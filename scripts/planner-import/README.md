# Importar tareas a Microsoft Planner

Script Node.js que carga las tareas del proyecto en Microsoft Planner.

**No requiere registrar ninguna app en Azure AD ni acceso a Microsoft Entra ID.**

## Cómo funciona

El script abre un navegador Chromium, te lleva a tu tablero de Planner y espera que inicies sesión. Una vez que el tablero carga, intercepta el token de autenticación que la propia app de Planner usa para hablar con la Graph API, y lo reutiliza para crear los buckets y tareas automáticamente.

---

## Paso 1: Instalar dependencias (solo la primera vez)

```bash
cd scripts/planner-import
node --version   # debe ser >= 18
npm install
npx playwright install chromium
```

---

## Paso 2: Ejecutar

```bash
node import-tasks.js
```

El script va a:
1. Abrir una ventana de Chromium con tu tablero de Planner
2. Si no estás logueado, iniciá sesión con tu cuenta de Microsoft
3. Una vez que cargue el tablero, el script continúa automáticamente y cierra el browser
4. Crea los buckets y tareas via Graph API

---

## Resultado esperado

Se crean **3 buckets** con **13 tareas**:

| Bucket | Tareas |
|--------|--------|
| 🐛 Bugs | Safe Area View (x2), Typo débito |
| 🎨 UX / Onboarding | Home scrolleable, Onboarding confuso, Deseos wizard (x2) |
| 🚀 Épica: Quiero Practicar | PIN, Patrón, Huella, Rostro, QR, Transferencia |

El script es **idempotente**: si lo ejecutás más de una vez, omite las tareas y buckets que ya existen.

---

## Notas

- Requiere Node.js 18 o superior y conexión a internet.
- No se guarda ningún token ni credencial en disco.
- El script cierra el browser en cuanto captura el token — no deja ventanas abiertas.
- Si ves un error 403 en la Graph API, asegurate de que tu cuenta tiene permisos de edición en ese plan de Planner.
