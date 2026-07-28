# Copilot Instructions — Como Pago (DANE Billetera)

## Project Overview

React Native / Expo SDK 56 educational finance app ("Como Pago") targeting children and learners with disabilities. Fully offline — all data is stored in SQLite via `expo-sqlite`. The UI and all user-facing strings are in **Spanish**.

- **New Architecture is enabled** (`newArchEnabled: true` in `app.json`)
- **Hermes JS engine** on both iOS and Android

## Build, Lint & Test

```bash
# Development
npx expo start                  # Start Metro bundler
npx expo run:android            # Run on Android
npx expo run:ios                # Run on iOS

# Lint
npm run lint                    # ESLint check
npm run lint:fix                # Auto-fix

# Test
npx jest                        # Full suite
npx jest --testPathPattern=HomeScreen  # Single screen tests
npx jest path/to/file.test.jsx  # Single test file

# Build (EAS)
eas build --platform android    # Production Android build
```

There is no TypeScript compilation step — the project uses JSX files with a `tsconfig.json` for editor support only.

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

Two React Context providers, both wrapped at the `App.js` level:
- **`AddRemoveContext`** — primary global state: wallet/savings money, current user, app refresh triggers
- **`ManualPaymentContext`** — payment flow state

Both are defined in `src/screens/WalletLearning/AddRemove/`. There is no Redux or other state library.

### Database Schema (5 tables)

| Table | Purpose |
|-------|---------|
| `User` | User profiles (name, photo, survey/tour completion) |
| `Money` | Master list of bill/coin denominations with images |
| `Wallet` | User's wallet contents (quantity per denomination) |
| `Saving` | User's savings contents (quantity per denomination) |
| `Wish` | User's savings goals |

Schema DDL and seed data live in `src/constants/bdStructure.js`.

### Data Access Layer (`src/dataAccess/`)

- `dineroBase.js` — generic CRUD for wallet/savings tables
- `Wallet.js`, `Savings.js` — wrap dineroBase with table-specific queries
- `User.js`, `Money.js`, `Wish.js` — direct SQL queries
- `Money.js` uses in-memory caching (`billsCache`, `coinsCache`)

DB query helpers are in `src/db/queries.js`: `executeQuery3` (write), `executeSelect` (read many), `executeSelectForSingle` (read one).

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
- Color palette is in `src/constants/colors.js` (primary blue `#0093FF`, wallet blue `#1f93d1`, savings green `#00DE8E`, etc.)

### SVG Support

SVGs are imported as React components via `react-native-svg-transformer` (configured in `metro.config.js`).

### Notifications

Toast messages use `react-native-flash-message` via helpers in `src/utils/functions/toastNotifcation.js`.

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
