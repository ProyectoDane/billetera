# Copilot Instructions — Como Pago (DANE Billetera)

## Project Overview

React Native / Expo SDK 57 educational finance app ("Como Pago") targeting children and learners with disabilities. Fully offline — all data is stored in SQLite via `expo-sqlite`. The UI and all user-facing strings are in **Spanish**.

- **New Architecture is enabled** (`newArchEnabled: true` in `app.json`)
- **Hermes JS engine** on both iOS and Android
- **Package manager: pnpm**, not npm (strict, non-flat `node_modules` — catches phantom dependencies that npm's hoisting silently allowed). Pinned via `packageManager` in `package.json`.

## Build, Lint & Test

```bash
# Development
pnpm start                      # Start Metro bundler
pnpm run android                # Run on Android
pnpm run ios                    # Run on iOS

# Lint
pnpm run lint                   # ESLint check (expo lint)
pnpm run lint:fix               # Auto-fix

# Test
pnpm test                       # Full suite
pnpm test -- --testPathPattern=HomeScreen  # Single screen tests
pnpm test -- path/to/file.test.jsx         # Single test file

# Build (EAS)
eas build --platform android    # Production Android build
```

There is no TypeScript in this project — plain JS/JSX only, no `tsconfig.json` (removed: leftover from an abandoned Expo Router experiment, zero `.ts`/`.tsx` files and zero path-alias usage anywhere in the repo).

## Architecture

### Data Flow

```
SQLite (expo-sqlite) → src/dataAccess/ → Context API → Screens/Components
```

- **No backend API.** The app is entirely client-side with a local SQLite database (`db.DaneWallet`).
- The database handle is stored in `global.db` after initialization in `Root.js`.

### Entry Point Chain

`index.js` → `App.js` (wraps in context providers) → `Root.js` (initializes DB, loads user, hides splash) → `AppNavigation`

### Navigation

Single `NavigationContainer` in `src/navigation/AppNavigation/index.jsx` (~388 lines) with nested stack navigators:
- **HomeNavigation** — root stack (28 screens)
- **MyWishesNavigation** — nested stack for wish management
- **InformationNavigation** — nested stack for info screens

Screen names and titles are centralized in `src/constants/constants.js` (`SCREEN_NAME`, `NAVIGATION_TITLE`).

### State Management

One `MoneyProvider` (`src/context/MoneyContext.jsx`) exposes four separately memoized contexts, plus two flow-specific providers, all wrapped at the `App.js` level:
- **`WalletMoneyContext`** — "Mi Billetera" bills/coins and totals
- **`SavingsMoneyContext`** — "Mis Ahorros" bills/coins and totals
- **`UserContext`** — current user, in-progress-purchase flag
- **`MoneyActionsContext`** — `reloadMoney`, `forceRefresh`, `waitRefresh`: stable callbacks, so a screen that only triggers a reload never re-renders on data changes
- **`ManualPaymentContext`** — manual-payment-flow (change/vuelto) state
- **`PracticeContext`** — PIN/pattern defined during the "Quiero practicar" flow

Consume through `useWalletMoney()`, `useSavingsMoney()`, `useUser()`, `useMoneyActions()` — each throws a clear error outside the provider. `ManualPaymentContext` lives in `src/screens/WalletLearning/AddRemove/`, `PracticeContext` in `src/screens/DigitalPayment/Practice/`. Render isolation is asserted by commit-count tests in `src/context/__test__`. There is no Redux or other state library.

Historical note: wallet/savings/user used to be one unmemoized `AddRemoveContext`; any balance change re-rendered every consumer. A single provider still owns all the state so `reloadMoney` can fill wallet and savings from one load.

### Database Schema (5 tables)

| Table | Purpose |
|-------|---------|
| `User` | User profiles (name, photo, survey/tour completion) |
| `Money` | Master list of bill/coin denominations with images |
| `MoneyHolding` | What the user holds, per denomination, with `kind` = `'wallet'` or `'saving'` |
| `Wish` | User's savings goals |
| `PaymentSimulationSettings` | Simulated payment-method config (enabled cards, account balance, etc.) |

**All SQL lives in `.sql` files under `src/db/sql/`** — never build SQL strings in JavaScript. Runtime files declare named statements (`-- name: selectById`) read through `statementsOf()` from `src/db/sqlFile.js`; migration files are executed whole.

The schema is versioned with `PRAGMA user_version`. `src/db/client.js` holds the connection, executors and migration runner; `src/db/migrations.js` the numbered list plus legacy-baseline detection; `src/db/seeds.js` the reference data; `src/db/pragma.js` the dynamic PRAGMAs.

To change the schema, add a new numbered `.sql` under `src/db/sql/migrations/` and append its entry — never edit a published migration.

`.sql` files are inlined at build time (`babel-plugin-inline-import`), so editing an existing one needs `expo start --clear` / `jest --clearCache`.

### Data Access Layer (`src/dataAccess/`)

- `moneyHolding.js` — `createHoldingAccess(kind)` factory over the single `MoneyHolding` table
- `Wallet.js`, `Savings.js` — bind that factory to `'wallet'` / `'saving'`, and expose `applyWalletChanges` / `applySavingChanges` for batched writes (one transaction, one cleanup DELETE)
- `User.js`, `Money.js`, `Wish.js`, `PaymentSimulationSettings.js` — one `.sql` file each
- `Money.js` caches denominations in memory (they are seed data and never change)

DB helpers are in `src/db/client.js`: `executeWrite` (INSERT/UPDATE/DELETE), `executeSelect` (read many), `executeSelectOne` (read one), `executeTransaction` (batch writes). The connection is one lazy promise — the first helper called opens the database and runs migrations, everyone else awaits that same promise.

## Key Conventions

### File Structure per Screen/Component

```
ScreenName/
├── index.jsx        # Re-export
├── ScreenName.jsx   # Component implementation
├── styles.jsx       # StyleSheet.create() definitions
└── __test__/        # Jest tests (where they exist)
```

### Screen Organization

Screens are grouped by feature domain under `src/screens/`:
- `DigitalPayment/` — authentication and payment method flows
- `WalletLearning/` — wallet management, savings, wishes, onboarding, profile
- `Home/` — main home screen

### Forms & Validation

Forms use `react-hook-form` with `yup` schemas defined in `src/validations/FormSchemas.js`. Validation messages are in Spanish (e.g., `'CAMPO REQUERIDO'`, `'DINERO INSUFICIENTE'`).

### Styling

- Each screen/component has a separate `styles.jsx` using `StyleSheet.create()`
- Legacy color palette is in `src/constants/colors.js` (primary blue `#0093FF`, wallet blue `#1f93d1`, savings green `#00DE8E`, etc.)
- `src/theme/index.js` holds design tokens (colors, spacing, radii, typography) on top of the legacy palette — prefer these in new/touched code, but there's no repo-wide migration in progress, so plenty of screens still reference `constants/colors.js` directly

### SVG Support

SVGs are imported as React components via `react-native-svg-transformer` (configured in `metro.config.js`).

### Notifications

User feedback goes through `toastNotification(message, type)` in `src/utils/functions/toastNotifcation.js`, which raises a **blocking native `Alert`** — not a toast, despite the name. This is deliberate: floating toasts were not being noticed by the users this app targets (see c8b690f, which moved them bottom → center → `autoHide: false` → `Alert`). `type` is one of success / warning / danger / info and only picks the title.

### Multi-Step Flows

`src/screens/DigitalPayment/QRPaymentFlow/` contains a reusable stepper pattern:
- **`useStepper`** hook — manages current step, `goToNextStep`, `goToPreviousStep`, `isFirstStep`, `isLastStep`
- **`Stepper`** component — accepts `steps={[{ label, component }]}`, `onComplete`, `onCancel`
- **`StepActions`** component — navigation buttons

Use `Stepper` for any sequential instructional or payment flow. Steps access shared state via closure over the parent component.

### Testing

- Jest with `jest-expo` preset
- Import `render` from `src/utils/test-utils` (not directly from `@testing-library/react-native`) — it wraps with mock navigation context via `src/utils/renderWithMockNavigation.jsx`
- Icon libraries are mocked in `jest-setup.js` (replaced with plain `View`); `Alert.alert` is also spied on
- Navigation test helpers in `src/utils/mockNavigation/`; the returned `navigation` mock is accessible from `render()` results
- Coverage ignores: utils, constants, navigation, validations, mockData
