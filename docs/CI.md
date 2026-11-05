# CI

Workflow: `.github/workflows/ci.yml`, corre en cada PR y en push a `master`.

## Job `test`

- Instala dependencias con pnpm (`pnpm install --frozen-lockfile`).
- Lint (`pnpm run lint`) — reporta pero no bloquea todavía (`continue-on-error`), mientras se termina de pagar la deuda de lint preexistente.
- Tests (`pnpm test --ci --coverage`) — sí bloquea el merge si falla.
- `expo-doctor` — reporta desalineación de versiones con el SDK de Expo, no bloquea.

No requiere ningún secret. Corre en cualquier fork/PR sin configuración adicional.

## Job `preview` — link de prueba por PR (EAS Update)

En cada PR, publica un [EAS Update](https://docs.expo.dev/eas-update/introduction/) apuntado a esa PR y comenta el link/QR directamente en GitHub — se abre desde Expo Go o un dev client, sin necesidad de generar un build nativo ni de correr nada localmente. Es el reemplazo "en la nube" de correr `expo start --tunnel` a mano.

**Solo sirve para cambios de JS.** Si el cambio agrega/actualiza un módulo nativo (algo que requiera `expo prebuild`), hace falta un build real (`eas build`), no una EAS Update.

### Setup (una sola vez, requiere acceso de admin al repo)

1. Necesitás una cuenta en [expo.dev](https://expo.dev) con acceso al proyecto (`projectId` ya configurado en `app.json` → `extra.eas.projectId`).
2. Generá un access token: [expo.dev/settings/access-tokens](https://expo.dev/settings/access-tokens) → "Create token".
3. En GitHub: `Settings` → `Secrets and variables` → `Actions` → `New repository secret` → nombre `EXPO_TOKEN`, valor el token generado.

Sin este secret, el job `preview` se salta solo (no rompe el CI, solo no publica el preview) y deja un warning explicando por qué.

### Qué hace exactamente

Usa la action oficial `expo/expo-github-action` (setup del CLI de EAS) + `expo/expo-github-action/preview` (publica el update con `eas update --auto` y comenta el resultado en la PR). No hay script propio que mantener.

