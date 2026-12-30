# Diagnostics and Error Reporting

Implements T-004 and TA-027.

## Backend logging

Supabase Edge Functions use the shared logging helper in
`supabase/functions/_shared/diagnostics.ts`.

Use `logOperation()` to record operation outcomes.

Only three fields are permitted in application logs.

- level
- operation
- code

Unknown operations and outcomes are normalized to safe fallback values.

Never log raw requests, exceptions, authentication credentials,
email addresses, verification codes, or gameplay payloads.

## Mobile error reporting

The mobile application uses Sentry for targeted JavaScript
error and crash reporting.

Configuration lives in:

- `apps/mobile/src/lib/sentry.ts`
- `apps/mobile/src/lib/diagnostics.ts`

Reporting requires all of the following:

- A non-development build
- iOS or Android
- A staging or production environment
- A configured EXPO_PUBLIC_SENTRY_DSN

Local development reporting is disabled.

## Privacy

Application error events are reconstructed using an explicit
allowlist before being submitted to Sentry.

Permitted application diagnostic data includes:

- Environment
- Error severity
- JavaScript platform
- Approved exception category
- Generic error message

Raw exception messages, stack traces, user information,
breadcrumbs, attachments, and gameplay payloads are excluded.

Sentry project-level filtering provides additional protection
for IP address and geographic information.

## Limitations

Native crash reporting is disabled because native events require
separate privacy controls and verification.

Automatic source map uploads, session tracking, performance
tracing, and session replay are disabled.

These restrictions intentionally limit debugging detail.

## Validation

Run the automated checks from the repository root.

- `npm run test:diagnostics`
- `npm run test:mobile`
- `npm run test:ci`

For manual verification, trigger a synthetic error in a staging
build and inspect the resulting Sentry event JSON.

Confirm that synthetic sensitive values are absent.

Never use real credentials or personal information in diagnostic
tests.
