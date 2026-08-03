#!/usr/bin/env node
/**
 * import-tasks.js
 * Importa tareas desde tasks-data.js a Microsoft Planner via Graph API.
 *
 * Autenticación: Abre Chromium, el usuario inicia sesión normalmente en Planner,
 * el script captura el token Bearer de las requests que la app hace a Graph API
 * y lo usa para crear los buckets y tareas. No requiere app registration en Azure AD.
 *
 * Uso: node import-tasks.js
 */

const { chromium } = require('playwright');
const { PLAN_ID, bucketsData } = require('./tasks-data');

const TENANT_ID = '00a83132-4221-4698-a787-6d679d557a90';
const PLANNER_URL = `https://planner.cloud.microsoft/webui/plan/${PLAN_ID}/view/board?tid=${TENANT_ID}`;
const GRAPH_BASE = 'https://graph.microsoft.com/v1.0';

// ─── Token capture via browser network interception ───────────────────────────

async function captureGraphToken(page, timeoutMs = 180_000) {
  let latestToken = null;

  const handler = (request) => {
    const auth = request.headers()['authorization'];
    if (auth?.startsWith('Bearer ') && request.url().includes('graph.microsoft.com')) {
      latestToken = auth.slice(7);
    }
  };

  page.on('request', handler);

  await new Promise((resolve, reject) => {
    const deadline = Date.now() + timeoutMs;
    const check = setInterval(() => {
      if (latestToken) {
        clearInterval(check);
        // Small extra wait to capture the most recent token
        setTimeout(resolve, 1500);
      } else if (Date.now() > deadline) {
        clearInterval(check);
        reject(new Error('Timeout: no se detectó tráfico hacia graph.microsoft.com. ¿Iniciaste sesión correctamente?'));
      }
    }, 500);
  });

  page.off('request', handler);
  return latestToken;
}

async function getAccessToken() {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  console.log('🌐 Se abrirá un navegador con Microsoft Planner.');
  console.log('   → Si te pide iniciar sesión, hacelo normalmente.');
  console.log('   → Una vez que cargue el tablero, el script continuará solo.');
  console.log('   → Tenés hasta 3 minutos.\n');

  const tokenPromise = captureGraphToken(page, 180_000);
  await page.goto(PLANNER_URL);

  let token;
  try {
    token = await tokenPromise;
  } finally {
    await browser.close();
  }

  console.log('✅ Token capturado correctamente\n');
  return token;
}

// ─── Graph API helper ─────────────────────────────────────────────────────────

async function graphCall(token, method, endpoint, body = null, extraHeaders = {}) {
  const res = await fetch(`${GRAPH_BASE}${endpoint}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...extraHeaders,
    },
    body: body ? JSON.stringify(body) : null,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Graph API ${method} ${endpoint} → ${res.status}: ${text}`);
  }

  if (res.status === 204) return null;
  return res.json();
}

// ─── Planner helpers ──────────────────────────────────────────────────────────

async function getExistingBuckets(token) {
  const data = await graphCall(token, 'GET', `/planner/plans/${PLAN_ID}/buckets`);
  return data.value; // [{ id, name, ... }]
}

async function createBucket(token, name) {
  return graphCall(token, 'POST', '/planner/buckets', {
    name,
    planId: PLAN_ID,
    orderHint: ' !',
  });
}

async function getExistingTasks(token) {
  const data = await graphCall(token, 'GET', `/planner/plans/${PLAN_ID}/tasks`);
  return data.value; // [{ id, title, bucketId, ... }]
}

async function createTask(token, bucketId, title) {
  return graphCall(token, 'POST', '/planner/tasks', {
    planId: PLAN_ID,
    bucketId,
    title,
    orderHint: ' !',
  });
}

async function setTaskDescription(token, taskId, description) {
  // Graph API requires If-Match with the task details etag before PATCH
  const details = await graphCall(token, 'GET', `/planner/tasks/${taskId}/details`);
  const etag = details['@odata.etag'];
  await graphCall(
    token,
    'PATCH',
    `/planner/tasks/${taskId}/details`,
    { description },
    { 'If-Match': etag, Prefer: 'return=representation' }
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log('🚀 Importador de tareas → Microsoft Planner');
  console.log(`   Plan ID: ${PLAN_ID}\n`);

  const token = await getAccessToken();
  console.log('✅ Autenticado correctamente\n');

  // Fetch current state of the plan
  const [existingBuckets, existingTasks] = await Promise.all([
    getExistingBuckets(token),
    getExistingTasks(token),
  ]);

  const bucketByName = Object.fromEntries(existingBuckets.map((b) => [b.name, b.id]));
  const existingTitles = new Set(existingTasks.map((t) => t.title));

  let createdBuckets = 0;
  let createdTasks = 0;
  let skippedTasks = 0;

  for (const bucket of bucketsData) {
    // Create bucket if it doesn't exist
    let bucketId = bucketByName[bucket.name];
    if (!bucketId) {
      process.stdout.write(`📁 Creando bucket "${bucket.name}" ... `);
      const newBucket = await createBucket(token, bucket.name);
      bucketId = newBucket.id;
      createdBuckets++;
      console.log('✅');
    } else {
      console.log(`📁 Bucket ya existe: "${bucket.name}"`);
    }

    // Create tasks inside the bucket
    for (const task of bucket.tasks) {
      if (existingTitles.has(task.title)) {
        console.log(`   ⏭️  Ya existe: ${task.title}`);
        skippedTasks++;
        continue;
      }

      process.stdout.write(`   ➕ ${task.title} ... `);
      const newTask = await createTask(token, bucketId, task.title);

      if (task.description) {
        await setTaskDescription(token, newTask.id, task.description);
      }

      createdTasks++;
      console.log('✅');
    }
  }

  console.log('\n─────────────────────────────────────────────');
  console.log('✅ Importación completada');
  console.log(`   📁 Buckets creados:  ${createdBuckets}`);
  console.log(`   ✅ Tareas creadas:   ${createdTasks}`);
  console.log(`   ⏭️  Tareas omitidas: ${skippedTasks} (ya existían)`);
  console.log('─────────────────────────────────────────────\n');
}

main().catch((err) => {
  console.error('\n❌ Error:', err.message);
  process.exit(1);
});
