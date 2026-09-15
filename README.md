# Como Pago (DANE Billetera)

App educativa de billetera virtual (React Native + Expo), pensada para enseñar a chicos y personas con discapacidad a usar una billetera digital: cargar/retirar dinero, ahorrar, pagar con QR o transferencia, simulados de forma offline. Todo el contenido de la UI está en español.

## Setup

Requisitos: **Node >= 24** y **pnpm** (versión fijada en `package.json` → `packageManager`; si no lo tenés, `corepack enable` lo resuelve solo).

```bash
pnpm install
pnpm start          # abre el menú de Expo (QR para dispositivo físico, opciones de emulador/simulador)
pnpm run android    # build + run nativo en un emulador/dispositivo Android conectado
pnpm run ios        # build + run nativo en simulador iOS (solo Mac)
```

No hay backend: todo el estado persiste localmente en SQLite (`expo-sqlite`), no hace falta ningún servidor ni variable de entorno para levantar la app.

### ¿Por qué pnpm y no npm?

El repo migró de npm a pnpm porque el `node_modules` "plano" de npm ocultaba dependencias fantasma (paquetes usados en el código pero nunca declarados en `package.json`, que solo funcionaban por casualidad gracias al hoisting de npm). pnpm resuelve estrictamente solo lo declarado, así que un `pnpm install` limpio es la forma más confiable de detectar ese tipo de bug antes de que llegue a producción.

## Testing

```bash
pnpm test               # suite completa (Jest + jest-expo + Testing Library)
pnpm run test:watch     # modo watch
pnpm run test:coverage  # con reporte de cobertura
pnpm run lint           # ESLint (expo lint)
pnpm run lint:fix       # auto-fix de lo que ESLint pueda arreglar solo
```

Ver `docs/TESTING_PLAN.md` para el estado de cobertura y el plan de E2E con Detox.

## CI

Ver `docs/CI.md`. En resumen: cada PR corre lint + test + `expo-doctor`, y además publica un link/QR de prueba (EAS Update) comentado directamente en la PR — abrí ese link desde Expo Go para probar los cambios de esa PR sin instalar nada localmente.

## Arquitectura

```
SQLite (expo-sqlite) → src/dataAccess/ → Context API → Pantallas/Componentes
```

- **Sin backend.** Todo el estado vive en SQLite local (`db.DaneWallet`), inicializado en `Root.js`.
- **Entry point:** `index.js` → `App.js` (monta los providers de Context) → `Root.js` (inicializa la DB, carga el usuario, oculta el splash) → `AppNavigation`.
- **Navegación:** un solo `NavigationContainer` en `src/navigation/AppNavigation/index.jsx`, con stacks anidados por dominio (Home, MyWishes, Information). Nombres de pantalla y títulos centralizados en `src/constants/constants.js` (`SCREEN_NAME`, `NAVIGATION_TITLE`) — no hay strings de rutas hardcodeados sueltos por el código.

### Estado global (Context API, sin Redux)

Cinco Context providers, todos montados en `App.js`, cada uno memoizando su `value` para no re-renderizar pantallas que no les corresponde:

| Context | Qué guarda |
|---|---|
| `WalletMoneyContext` | Billetes/monedas y totales de "Mi Billetera" |
| `SavingsMoneyContext` | Billetes/monedas y totales de "Mis Ahorros" |
| `UserContext` | Usuario actual, flag de compra en curso, refresh global |
| `ManualPaymentContext` | Estado del flujo de pago manual (vuelto) |
| `PracticeContext` | PIN/patrón definido durante el flujo "Quiero practicar" |

Antes eran dos contexts (`AddRemoveContext` + `ManualPaymentContext`); `AddRemoveContext` mezclaba wallet + savings + usuario en un solo objeto, así que cualquier cambio de saldo re-renderizaba pantallas que no tenían nada que ver. Se separó por dominio para que cada pantalla solo escuche los datos que realmente usa.

### Theming

`src/theme/index.js` centraliza colores, spacing, radios y tipografía como tokens de diseño (por encima de la paleta legacy en `src/constants/colors.js`, que sigue existiendo para no romper nada de golpe). El objetivo es ir migrando estilos hardcodeados hacia estos tokens, no reescribir todo de una vez.

### Base de datos (SQLite, `src/db/queries.js` + `src/dataAccess/`)

| Tabla | Contenido |
|---|---|
| `User` | Perfil (nombre, foto, encuesta/tour completados) |
| `Money` | Maestro de denominaciones de billetes/monedas |
| `Wallet` | Billetes/monedas que tiene el usuario en la billetera |
| `Saving` | Billetes/monedas que tiene el usuario en ahorros |
| `Wish` | Deseos/metas de ahorro |
| `PaymentSimulationSettings` | Configuración del simulador de pagos (tarjetas habilitadas, saldo en cuenta, etc.) |

DDL y datos semilla en `src/constants/bdStructure.js`. Helpers de bajo nivel en `src/db/queries.js`: `executeQuery3` (INSERT/UPDATE/DELETE), `executeSelect` (lee muchas filas), `executeSelectForSingle` (lee una fila o `null`).

### Estructura de carpetas por pantalla

```
NombrePantalla/
├── index.jsx        # re-export
├── NombrePantalla.jsx  # implementación
├── styles.jsx        # StyleSheet.create()
└── __test__/          # tests (donde existen)
```

Pantallas agrupadas por dominio bajo `src/screens/`: `DigitalPayment/` (login biométrico, PIN/patrón, pagos QR/transferencia), `WalletLearning/` (billetera, ahorros, deseos, onboarding, perfil), `Home/`.

### Testing

- `import { render } from '../../../utils/test-utils'` (no directo de `@testing-library/react-native`) — envuelve el componente con mocks de navegación y de los 5 Context providers (`src/utils/renderWithMockNavigation.jsx`).
- Mocks de librerías nativas (cámara, autenticación biométrica, íconos) en `jest-setup.js` y `src/db/__mocks__/queries.js`.
