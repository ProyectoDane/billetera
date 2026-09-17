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

Un `MoneyProvider` (`src/context/MoneyContext.jsx`) que expone cuatro contexts memoizados por separado, más dos providers propios de flujos, todos montados en `App.js`:

| Context | Qué guarda |
|---|---|
| `WalletMoneyContext` | Billetes/monedas y totales de "Mi Billetera" |
| `SavingsMoneyContext` | Billetes/monedas y totales de "Mis Ahorros" |
| `UserContext` | Usuario actual y flag de compra en curso |
| `MoneyActionsContext` | `reloadMoney`, `forceRefresh`, `waitRefresh` — callbacks de identidad estable; quien sólo dispara una recarga no re-renderiza cuando cambian los números |
| `ManualPaymentContext` | Estado del flujo de pago manual (vuelto) |
| `PracticeContext` | PIN/patrón definido durante el flujo "Quiero practicar" |

Antes era un solo `AddRemoveContext` con wallet + savings + usuario en un objeto sin memoizar, así que cualquier cambio de saldo re-renderizaba pantallas que no tenían nada que ver. Un solo provider alimenta los cuatro contexts para que `reloadMoney` siga cargando billetera y ahorros de una; cada pantalla se suscribe sólo al dominio que usa vía `useWalletMoney()`, `useSavingsMoney()`, `useUser()` o `useMoneyActions()`. El aislamiento está verificado con tests de conteo de commits (`src/context/__test__`).

### Theming

`src/theme/index.js` centraliza colores, spacing, radios y tipografía como tokens de diseño (por encima de la paleta legacy en `src/constants/colors.js`, que sigue existiendo para no romper nada de golpe). El objetivo es ir migrando estilos hardcodeados hacia estos tokens, no reescribir todo de una vez.

### Base de datos (SQLite, `src/db/` + `src/dataAccess/`)

| Tabla | Contenido |
|---|---|
| `User` | Perfil (nombre, foto, encuesta/tour completados) |
| `Money` | Maestro de denominaciones de billetes/monedas |
| `MoneyHolding` | Billetes/monedas que tiene el usuario, con `kind` = `'wallet'` o `'saving'` |
| `Wish` | Deseos/metas de ahorro |
| `PaymentSimulationSettings` | Configuración del simulador de pagos (tarjetas habilitadas, saldo en cuenta, etc.) |

**Todo el SQL vive en archivos `.sql`.** Ningún string de SQL se arma en JavaScript.

```
src/db/
├── client.js        # conexión, executors y runner de migraciones
├── migrations.js    # lista versionada + detección de bases legacy
├── seeds.js         # datos semilla (billetes, monedas, usuarios)
├── schema.js        # nombres de tablas/índices para la introspección
├── pragma.js        # PRAGMAs (son dinámicos, no pueden ser .sql)
├── sqlFile.js       # parser de statements nombrados
└── sql/
    ├── migrations/001_create_tables.sql
    ├── migrations/002_add_account_balance.sql
    ├── migrations/003_unique_money_indexes.sql
    ├── migrations/005_merge_money_holdings.sql
    ├── user.sql  wish.sql  money.sql
    ├── moneyHolding.sql
    ├── paymentSettings.sql
    └── seeds.sql
```

`Wallet` y `Saving` eran la misma tabla con distinto nombre. La migración 5 las unificó en `MoneyHolding`, distinguidas por `kind`. `src/dataAccess/moneyHolding.js` expone una factory; `Wallet.js` y `Savings.js` sólo la atan a su `kind`.

Para escribir varios cambios juntos usá `applyWalletChanges(userId, { added, removed })` (o `applySavingChanges`): corre todo en **una** transacción y limpia las filas en cero con **un solo** DELETE, en vez de uno por denominación.

Los `.sql` de migración se ejecutan enteros. Los de runtime declaran varios statements con nombre:

```sql
-- name: selectById
SELECT * FROM User WHERE id = ?;
```

y se consumen así:

```js
import { statementsOf } from '../db/sqlFile';
import userSql from '../db/sql/user.sql';

const sql = statementsOf(userSql);
await executeSelectOne(sql.selectById, [userId]);
```

`statementsOf` tira error si pedís un nombre que no existe, así que un typo se ve en el primer uso.

#### Versionado

Al abrir la app se lee `PRAGMA user_version` y sólo corren las migraciones con versión mayor, cada una en una transacción que además estampa la nueva versión. Una base previa sin versionar se detecta por introspección **una sola vez** y se estampa; desde ahí el arranque es una única lectura.

Para cambiar el esquema: agregar un `.sql` nuevo con el número siguiente y su entrada al final de `migrations`. **Nunca editar una migración ya publicada.**

#### Importante: caché al editar un `.sql`

Los `.sql` se inlinean en tiempo de build (`babel-plugin-inline-import` + `sourceExts` en `metro.config.js`). Metro y Jest cachean por el hash del archivo **JS**, así que si editás un `.sql` el cambio no se toma solo:

```bash
npx expo start --clear
```

```bash
npx jest --clearCache
```

Esto no afecta agregar archivos nuevos, sólo editar existentes.

#### Helpers

En `src/db/client.js`: `executeWrite` (INSERT/UPDATE/DELETE), `executeSelect` (muchas filas), `executeSelectOne` (una fila o `null`), `executeTransaction` (agrupa escrituras).

La conexión es una sola promesa perezosa: el primer helper que se llame abre la base y corre las migraciones; el resto espera esa misma promesa. No hay que inicializar nada a mano antes de consultar.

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

- `import { render } from '../../../utils/test-utils'` (no directo de `@testing-library/react-native`) — envuelve el componente con mocks de navegación y de todos los Context providers (`src/utils/renderWithMockNavigation.jsx`).
- Mocks de librerías nativas (cámara, autenticación biométrica, íconos) en `jest-setup.js` y `src/db/__mocks__/queries.js`.
