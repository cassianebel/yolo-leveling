# YOLO Leveling Testing Guide

## Overview

YOLO Leveling uses layered automated testing to verify domain logic,
mobile components, backend integration, database authorization,
and end-to-end application behavior.

## Prerequisites

- Node.js version specified in .nvmrc
- npm
- Docker-compatible runtime
- Supabase CLI 3.8.0
- Maestro CLI
- Java 21 for Maestro
- Xcode and iOS Simulator for iOS E2E tests
- Android Studio and Android Emulator for Android E2E tests

See development.md for environment setup.

## Testing layers

| Layer             | Framework                             | Location                   |
| ----------------- | ------------------------------------- | -------------------------- |
| Domain logic      | Vitest                                | packages/game-engine/src/  |
| Mobile components | Jest and React Native Testing Library | apps/mobile/src/**tests**/ |
| Integration       | Node.js test runner                   | tests/integration/         |
| Database policies | pgTAP                                 | supabase/tests/database/   |
| End-to-end        | Maestro                               | .maestro/                  |

## Available commands

Run all commands from the repository root.

| Command                    | Purpose                          |
| -------------------------- | -------------------------------- |
| npm run typecheck          | TypeScript validation            |
| npm run lint               | ESLint validation                |
| npm run test:unit          | Game engine tests                |
| npm run test:unit:watch    | Continuous unit testing          |
| npm run test:mobile        | Mobile component tests           |
| npm run test:integration   | Local Supabase integration tests |
| npm run test:db            | PostgreSQL policy tests          |
| npm run migration:validate | Lint the public database schema  |
| npm run test:backend       | Combined backend checks          |
| npm run test:e2e:syntax    | Validate Maestro flow syntax     |
| npm run test:e2e:ios       | iOS end-to-end tests             |
| npm run test:e2e:android   | Android end-to-end tests         |
| npm run test:e2e           | Combined end-to-end tests        |
| npm test                   | Unit and component tests         |
| npm run test:ci            | Pull request checks              |
| npm run test:all           | All automated checks             |

## Daily development

Run fast tests during implementation:

```bash
npm test
```

Before submitting a pull request:

```bash
npm run db:start
npm run test:ci
```

## End-to-end testing

Install standalone application builds before running Maestro.
Rebuild after application changes to test the latest code.

### iOS Simulator

From apps/mobile:

```bash
EXPO_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321 \
npx expo run:ios --configuration Release --device
```

From the repository root:

```bash
npm run test:e2e:ios
```

### Android Emulator

From apps/mobile:

```bash
EXPO_PUBLIC_SUPABASE_URL=http://10.0.2.2:54321 \
npx expo run:android --variant release --device
```

From the repository root:

```bash
npm run test:e2e:android
```

## Continuous integration

GitHub Actions runs .github/workflows/ci.yml on pull requests
targeting main.

The workflow installs dependencies, starts an isolated local
Supabase instance and executes npm run test:ci.

Device-based Maestro tests currently run locally.

## Testing conventions

- Add tests alongside each new gameplay feature.
- Test successful, invalid and boundary cases.
- Verify authorization and cross-account isolation.
- Use synthetic test data.
- Keep integration tests isolated from hosted environments.
- Use transactions and rollback for database test fixtures.
- Never commit credentials or authentication tokens.
- Prioritize meaningful behavioral coverage.
