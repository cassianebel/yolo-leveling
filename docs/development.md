# Development Environment

## Prerequisites

- Node.js 24 (see .nvmrc)
- npm
- OrbStack or another Docker-compatible runtime
- Supabase CLI
- Xcode for iOS development
- Android Studio for Android development

## Initial setup

```bash
npm ci
npm run db:start
cp apps/mobile/.env.example apps/mobile/.env.local
```

Run `npm run db:status` to retrieve the local publishable key.
Populate `.env.local` before launching the application.

## Environments

| Environment | Configuration  | Backend                  |
| ----------- | -------------- | ------------------------ |
| Local       | .env.local     | Local Supabase           |
| Staging     | EAS preview    | yolo-leveling-staging    |
| Production  | EAS production | yolo-leveling-production |

## Daily development

Run commands from the repository root.

```bash
npm run db:start
npm run mobile:ios:simulator
```

For physical iPhone development, configure the local Supabase URL
using the Mac's LAN address.

```bash
npm run mobile:ios:device
```

For Android emulator development, configure JAVA_HOME to point to
a compatible JDK and start an Android virtual device.

```bash
npm run mobile:android:emulator
```

Stop Metro before switching backend addresses.

## Local Supabase addresses

| Client           | Address                   |
| ---------------- | ------------------------- |
| Supabase Studio  | http://127.0.0.1:54323    |
| iOS Simulator    | http://127.0.0.1:54321    |
| Android Emulator | http://10.0.2.2:54321     |
| Physical iPhone  | http://<MAC_LAN_IP>:54321 |

Use trusted private networks for physical device development.

## Staging

From apps/mobile:

```bash
EXPO_NO_DOTENV=1 npx eas-cli@latest env:exec preview \
  'npx expo start --dev-client --clear'
```

Build a standalone staging simulator application:

```bash
npx eas-cli@latest build --platform ios --profile preview-simulator
```

## Security

- Never commit .env.local or database credentials.
- Only publishable Supabase keys belong in mobile configuration.
- Never expose secret keys or service-role credentials.
- Use synthetic data in local and staging environments.
- Require manual approval for production deployments.
- EAS environment validation runs before dependency installation.

## Validation

```bash
npm run typecheck
npm run lint
npm test
```

## Troubleshooting

After reinstalling npm dependencies, refresh CocoaPods if native
source files are missing:

```bash
cd apps/mobile/ios
pod install
```

For stale iOS build artifacts, run from apps/mobile:

```bash
npx expo run:ios --device --no-build-cache
```
