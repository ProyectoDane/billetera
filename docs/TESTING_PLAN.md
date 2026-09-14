# Plan: Cobertura de tests 80% + flujos E2E (Detox)

## ⏸️ Estado actual (pausado — retomar desde acá)

**Última actualización:** 2026-08-03 (el split de `AddRemoveContext` en `WalletMoneyContext`/`SavingsMoneyContext`/`UserContext` es posterior a esta fecha — las menciones de `AddRemoveContext` más abajo describen el estado de ese momento)

### ✅ Completado y verificado
- **Infraestructura de testing reparada** (jest, jest-expo, RNTL instalados y configurados; ver `jest.config.js` / `jest-setup.js`).
- **Mocks reutilizables** creados: `src/db/__mocks__/queries.js`, mocks globales de `expo-local-authentication`, `expo-camera`, `react-native-reanimated`, `react-native-worklets`, `@expo/vector-icons`, `.svg` (`src/utils/svgMock.js`).
- **Cobertura de tests unitarios: OBJETIVO CUMPLIDO ✅**
  - **111 test suites / 706 tests, 100% passing** (`npx jest`).
  - Cobertura global (`npx jest --coverage`): **92.56% statements / 80.51% branches / 90.93% functions / 94.42% lines** — los 4 objetivos de 80% están superados.
  - Cubre: `src/dataAccess/*`, `src/db/queries.js`, los 3 Context providers (`AddRemoveContext`, `ManualPaymentContext`, `PracticeContext`), los 26 componentes de `src/components/`, todas las pantallas de `src/screens/WalletLearning/*` (18 subcarpetas) y `src/screens/Home`, y las 30 subcarpetas de `src/screens/DigitalPayment/`.
- **Detox — setup base (parcial, sin build/emulador validado end-to-end):**
  - `detox@20.51.4` instalado como devDependency.
  - `.detoxrc.js` en la raíz: apps `android.debug`/`android.release`, device `emulator` (AVD `Medium_Phone_API_36`, ya existe en esta máquina).
  - `e2e/jest.config.js` configurado con los runners de Detox.
  - Plugins de Expo config (sobreviven a `expo prebuild`, ya que `android/`/`ios/` están gitignored):
    - `plugins/withDetox.js` — inyecta en `android/app/build.gradle`: `testBuildType`, `testInstrumentationRunner`, dependencias `androidTestImplementation` de Detox/AndroidX Test.
    - `plugins/withDetoxTestClass.js` — escribe la clase Java `DetoxTest.java` (instrumentation entrypoint) bajo `android/app/src/androidTest`.
  - Ambos plugins registrados en `app.json` → `expo.plugins`. Verificado con `npx expo prebuild --platform android --no-install` que el gradle resultante incluye los hooks correctos.
  - `testID`s agregados a pantallas clave (HomeScreen, MyWishes/ItemWish, AddRemove, varias de DigitalPayment) para que Detox pueda targetearlas de forma confiable.
  - Scripts npm agregados: `e2e:build`, `e2e:test`, `e2e:build:release`, `e2e:test:release` (ver `package.json`).
  - **4 archivos de flujos E2E ya escritos** (sintaxis válida, no corridos contra un build real todavía):
    - `e2e/onboarding.test.js`
    - `e2e/walletAddRemove.test.js`
    - `e2e/wishSavings.test.js`
    - `e2e/digitalPayment.test.js`

### ⚠️ Pendiente / próximos pasos al retomar
1. **Validar el build real de Detox en Android**: correr `npx detox build -c android.emu.debug` (requiere `export ANDROID_HOME=~/Library/Android/sdk` y agregar `$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator` al PATH — no están en el PATH por defecto en este entorno). Esto compila un APK debug + androidTest vía Gradle, puede tardar varios minutos la primera vez.
2. **Correr los 4 flujos E2E** contra el emulador (`npx detox test -c android.emu.debug`) y ajustar los `testID`/selectores según lo que realmente falle (fue escrito pero no verificado end-to-end contra un emulador corriendo).
3. **`docs-testing`** (todo pendiente): una vez validado el flujo E2E real, documentar en el README (o acá mismo) cómo correr `npm test`, `npm run test:coverage`, `npm run e2e:build` y `npm run e2e:test`, incluyendo el paso de exportar `ANDROID_HOME`/PATH.
4. Considerar agregar un `coverageThreshold` en `jest.config.js` (ej. `{ global: { statements: 80, branches: 80, functions: 80, lines: 80 } }`) para que `npm run test:coverage` falle si la cobertura regresa por debajo del 80%.

### Tracking (tabla SQL `todos` de la sesión original)
| Todo | Estado |
|---|---|
| fix-test-infra | ✅ done |
| mock-infra | ✅ done |
| test-data-access | ✅ done |
| test-contexts | ✅ done |
| test-components | ✅ done |
| test-screens-home | ✅ done |
| test-screens-wallet-learning | ✅ done |
| test-screens-digital-payment | ✅ done |
| coverage-gap-fill | ✅ done |
| detox-setup | 🟡 in_progress (config listo, falta validar build real) |
| e2e-onboarding | 🟡 in_progress (archivo escrito, falta correr contra emulador) |
| e2e-wallet-add-remove | 🟡 in_progress (archivo escrito, falta correr contra emulador) |
| e2e-wish-savings | 🟡 in_progress (archivo escrito, falta correr contra emulador) |
| e2e-digital-payment | 🟡 in_progress (archivo escrito, falta correr contra emulador) |
| docs-testing | ⬜ pending |

---


## Contexto / hallazgos clave

- El proyecto tiene `jest.config.js`, `jest-setup.js` y 9 tests ya escritos, **pero `jest`, `jest-expo`,
  `@testing-library/react-native` y `jest-watch-typeahead` NO están instalados** (no figuran en
  `package.json` ni en `node_modules`). Hoy `npx jest` falla con "Preset jest-expo not found".
  Esto se corrige primero (Fase 0), es bloqueante para todo lo demás.
- `coveragePathIgnorePatterns` ya excluye: `src/utils`, `src/constants`, `src/navigation`,
  `src/validations`, `src/mockData/deseos.js`, `src/screens/FulfillWish`. El 80% aplica sobre el resto:
  `src/components` (26 carpetas), `src/screens/**` (~270 archivos .jsx entre Home, DigitalPayment,
  WalletLearning), `src/dataAccess`, `src/db`, y los Context (`WalletMoneyContext`, `SavingsMoneyContext`, `UserContext`, `ManualPaymentContext`,
  `PracticeContext`).
- Alcance acordado con el usuario: **80% global** sobre todo lo anterior (esfuerzo completo, no por fases
  reducidas).
- E2E: usar **Detox**, plataforma **Android** solamente, cubriendo 4 flujos críticos:
  1. Onboarding / Survey inicial
  2. Agregar / quitar dinero en la billetera
  3. Crear un deseo (wish) y ahorrar para él
  4. Simular un pago digital (QR o transferencia)
- Detox requiere un build nativo (dev client / debug APK), no Expo Go. El proyecto ya tiene
  `newArchEnabled: true` y Hermes, hay que validar compatibilidad de versión de Detox con RN 0.86 / New
  Architecture.

## Enfoque general

1. **Fase 0 — Reparar infraestructura de testing (bloqueante).**
2. **Fase 1 — Infraestructura de cobertura y convenciones** (helpers de mocks para SQLite, contexts,
   navigation ya existentes; mocks reutilizables para `expo-sqlite`, `expo-local-authentication`,
   `expo-image-picker`, `expo-camera`, etc.).
3. **Fase 2 — Tests unitarios de capa de datos** (`src/dataAccess/*`, `src/db/queries.js`): es la base
   más fácil de llevar a alta cobertura y desbloquea tests de screens que dependen de ella.
4. **Fase 3 — Tests de Context providers** (`AddRemoveContext`, `ManualPaymentContext`,
   `PracticeContext`).
5. **Fase 4 — Tests de componentes compartidos** (`src/components/*`, 26 componentes, patrón ya
   existente en `CustomButton`/`ProfileButton`).
6. **Fase 5 — Tests de screens por dominio**, en tandas:
   - `src/screens/Home`
   - `src/screens/WalletLearning/*` (18 subcarpetas: HomeScreen, Profile, NewWish, MyWishes, MyWallet,
     MySavings, Buy, AddRemove, Onboarding, Survey, SwitchUser, HowToUseApp, About, Information,
     Calculator, SignLanguage, WishesHome, WishesFulfilled)
   - `src/screens/DigitalPayment/*` (29 subcarpetas: flujos de PIN/patrón/huella/FaceID, QR, transferencias,
     selección de método, práctica, etc.)
7. **Fase 6 — Medir cobertura global, iterar sobre gaps** hasta llegar a ≥80% (statements/lines/branches/
   functions) vía `npx jest --coverage`, agregando tests dirigidos a los archivos con menor cobertura.
8. **Fase 7 — Configurar Detox para Android** (instalación, `.detoxrc.js`, build debug, config de
   `metro.config` si aplica, carpeta `e2e/`).
9. **Fase 8 — Escribir los 4 flujos E2E** listados arriba.
10. **Fase 9 — Documentación**: actualizar README/CONTRIBUTING (o crear sección) con cómo correr
    `npx jest --coverage` y `detox test`, y dejar scripts npm (`test`, `test:coverage`, `e2e:build`,
    `e2e:test`) en `package.json`.

## Consideraciones / riesgos

- 270 archivos de screens/components es un volumen grande; el trabajo se ejecutará en tandas por
  subcarpeta para poder validar (`npx jest --coverage`) incrementalmente y evitar regresiones masivas.
- Muchas screens usan SQLite (`global.db`), `expo-local-authentication`, `expo-camera`,
  `expo-image-picker`: se necesitarán mocks centralizados (posiblemente en `jest-setup.js` o
  `__mocks__/`) para evitar duplicar mocks en cada test.
- Detox + New Architecture + RN 0.86 puede requerir configuración específica (Hermes, `reactNativeDependencies`,
  `expo-dev-client`). Se validará versión compatible durante la Fase 7 antes de escribir los flujos.
- El umbral de 80% se aplicará vía `coverageThreshold` en `jest.config.js` una vez alcanzado, para que
  quede como gate permanente.

## Todos

Reflejados en la tabla `todos` (ver SQL) con dependencias entre fases.
