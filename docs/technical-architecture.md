# YOLO LEVELING — Technical Architecture

Status: Foundational decisions complete; implementation validation pending

## Purpose
Document approved technical architecture decisions for the nine playable MVP increments. Gameplay rules follow the game design and MVP scope.

## Decision process
Evaluate alternatives, trade-offs, implementation effort and suitability for solo development. Recommendations are provisional until explicitly approved.

## Proposed architectural goals
- Support incremental playable releases.
- Maintain consistent, testable gameplay rules and preserve historical data.
- Favor maintainability, accessibility, privacy and minimal infrastructure.
- Avoid premature complexity while allowing future expansion.

## Approved decisions
### TA-001 — Target application platforms
**Approved: B — Cross-platform mobile.**
- Support iOS and Android with a shared application codebase.
- Prioritize iPhone during initial development and testing; validate Android before cross-platform release.
- Basic iPad compatibility is the recommended baseline; optimized tablet layouts and desktop web are deferred proposals, not separate approved requirements.
- Framework selection remains independent.

### TA-002 — Mobile application framework
**Approved: A — React Native with Expo.**
- Use React Native and Expo for the shared iOS and Android application.
- Support native capabilities through Expo-compatible libraries and custom native modules when needed.
- Expo development builds are recommended; specific build tooling remains pending.
- Navigation, language and individual libraries remain separate decisions.

### TA-003 — Programming language
**Approved: B — TypeScript with strict type checking.**
- Use TypeScript with strict compiler checking from the beginning for application and gameplay logic.
- Maintain explicit typed contracts between modules.
- Runtime validation at external data boundaries is recommended; validation tooling remains pending.
- Example domain types are illustrative, not finalized models. Database migrations and platform configuration may use their required languages.

### TA-004 — Project organization
**Approved: B — Lightweight monorepo.**
- Maintain one Git repository with workspace members `apps/mobile` and `packages/game-engine` initially.
- Keep gameplay logic and its tests independent of React Native and Expo.
- Extract additional shared packages only when justified by actual needs.
- Do not require dedicated monorepo build orchestration initially.
- See the [repository layout](development.md#repository-layout) for current paths and suggested organization. TA-005 covers workspace tooling. A future web application remains outside MVP scope.

### TA-005 — Package manager and workspace tooling
**Approved: A — npm workspaces.**
- Use npm and its built-in workspace support.
- Maintain a shared root package-lock.json.
- Initially configure apps/mobile and packages/game-engine as workspace members.
- No dedicated monorepo orchestration tooling initially.
- Exact versions, scripts and build settings remain pending.

### TA-006 — Navigation and routing
**Approved: A — Expo Router.**
- Use file-based routing with Expo Router, typed routes and deep linking support.
- Keep route files lightweight; organize screen implementations in feature modules.
- Keep gameplay logic independent of navigation.
- Actual navigation hierarchy, tabs, modals and layouts remain pending UX design.

### TA-007 — Backend platform
**Approved: A — Supabase.**
- Use Supabase as the managed backend, with PostgreSQL as the relational database foundation.
- Favor transactional gameplay updates and reduced infrastructure maintenance.
- Supabase Auth is approved in TA-008; Supabase Storage remains recommended, with storage details pending.
- Authoritative gameplay execution, transaction boundaries, database schema, security policies and offline functionality remain separate decisions.

### TA-008 — Authentication methods
**Approved: B — Passwordless email verification codes.**
- Use Supabase Auth for registration and sign-in through temporary email verification codes.
- Support persistent authentication sessions; no password management required.
- Apple and Google sign-in are potential future enhancements, not MVP commitments.
- Production email delivery, code expiration, secure session persistence, account recovery and deletion remain implementation considerations.

### TA-009 — Backend data access strategy
**Approved: C — Hybrid data access.**
- Use direct Supabase SDK access for secured reads and simple non-gameplay updates.
- Route gameplay mutations through server-authoritative commands; prohibit direct client writes to authoritative progression data.
- Enforce boundaries with row-level security and restricted database write permissions.
- PostgreSQL remains the authoritative data store. Execution and transaction mechanism approved in TA-010.

### TA-010 — Authoritative gameplay execution
**Approved: B — TypeScript engine with server-managed transactions.**
- Execute the shared TypeScript gameplay engine authoritatively in Supabase Edge Functions; client execution is for previews only.
- Use a server-side PostgreSQL connection and explicit transactions to read and lock state, calculate changes, persist state and history, and commit or roll back atomically.
- Avoid duplicating gameplay rules in SQL.
- Recommended Awakening proof of concept: verify workspace package deployment, connection configuration and transaction reliability. Transactional PostgreSQL functions remain a potential fallback, not an approved replacement.
- Database driver, connection configuration, authorization details remain pending; concurrency strategy approved in TA-011.

### TA-011 — Gameplay concurrency and duplicate protection
**Approved: B — Character-level serialization.**
- Acquire a transaction-scoped PostgreSQL character row lock before reading and modifying authoritative gameplay state; all gameplay mutations must follow this convention.
- Serialize commands for the same character while allowing different characters to progress concurrently.
- Use durable unique command identifiers and database uniqueness constraints to prevent duplicate processing. Persist command results atomically with gameplay updates; retries of the same command return the prior result without additional rewards.
- Validate quest eligibility independently of command deduplication; reject reuse of a command identifier for a different payload.
- Introduce during Awakening. Exact lock implementation, command schema, retry and timeout policies remain pending.

### TA-012 — Gameplay persistence model
**Approved: B — Hybrid current state and historical records.**
- Maintain directly retrievable current gameplay state alongside timestamped historical records and snapshots where needed.
- Persist current state and corresponding history in the same atomic transaction.
- Preserve original awarded XP and historical outcomes under the rules in effect at the time; do not silently rewrite history after rule or quest changes.
- Introduce historical persistence during Awakening and expand alongside each gameplay system.
- Full event sourcing is not adopted. Record types, snapshot granularity, retention, account deletion and rule versioning remain pending.

#### Applying TA-010 through TA-012 to character ranks

- Track the earned rank and whether a campaign has completed during that rank. Associate credit with the rank held at completion, even for campaigns started earlier. Use the ordered completion history so a timestamp tie cannot assign the same campaign to two ranks.
- In the same locked transaction, apply quest XP and campaign changes, then evaluate both requirements for the next rank under the applicable rule version. Award at most one rank, reset its campaign progress and record the transition. A retry must return the original result without another award or duplicate message.
- Include the prior rank and campaign credit in undo state. Undo restores that state along with the triggering quest and its effects. If an earlier campaign supplied credit and the undone quest only supplied the level, retain that earlier credit.
- Derive the next threshold and outstanding requirements from authoritative state. No separate promotion command or special quest is needed.

### TA-013 — Time-based gameplay processing
**Approved: B — On-demand processing.**
- Use authoritative server timestamps and reconcile elapsed attribute decay, inactivity thresholds and recurring quest periods before current-state retrieval and gameplay commands.
- Preserve effective historical dates separately from processing timestamps; prevent duplicate reconciliation using persisted processing state and the approved character-level transaction strategy.
- Derive calendar periods using the applicable player time zone. Direct reads must not present unreconciled progression as current.
- Introduce during Discipline; defer scheduled background reconciliation unless later justified.
- Exact time-zone handling, decay precision, reconciliation algorithms and historical granularity remain pending.

### TA-014 — Offline functionality
**Approved: B — Offline viewing with online gameplay.**
- Persist previously retrieved gameplay data locally for read-only offline access; identify cached information as last synchronized, not current.
- Require connectivity for authoritative gameplay commands and progression updates; refresh authoritative state upon reconnection.
- Defer offline command queues and synchronization beyond MVP; future phases are recommendations only.
- Cache technology, expiration, privacy safeguards and synchronization rules remain pending.

### TA-015 — Client state management
**Approved: B — TanStack Query + React state.**
- Use TanStack Query for server-state retrieval, mutations, cache updates, invalidation and persistent query caching.
- Use React hooks for component-local state and Context when shared client-only state is needed; do not duplicate server state in Context.
- PostgreSQL remains authoritative. Offline gameplay mutations remain deferred under TA-014.
- Defer Zustand until justified. Storage adapter approved in TA-016; cache policies and query keys remain pending; form management approved in TA-017.

### TA-016 — Local cache storage
**Approved: A — AsyncStorage.**
- Use React Native AsyncStorage as the persistent TanStack Query cache adapter for selected non-sensitive data.
- Cache remains read-only and non-authoritative; defer SQLite until justified.
- AsyncStorage is unencrypted; do not store credentials or sensitive free-text data in it. Explicit cache allowlisting, account isolation and clearing on sign-out are recommended safeguards pending detailed policy.
- SecureStore integration, cache expiration and privacy policies remain pending.

### TA-017 — Form management and runtime validation
**Approved: B — React Hook Form + Zod.**
- Use React Hook Form for substantial forms and React hooks for simple controls.
- Use Zod for runtime validation; share compatible input schemas between mobile and backend where practical.
- Client validation provides immediate feedback; server validation, authorization and gameplay invariants remain authoritative.
- Shared schema package structure, exact validation rules and reusable form components remain pending.

### TA-018 — Styling and UI component architecture
**Approved: A — React Native StyleSheet + custom components.**
- Use React Native StyleSheet and centralized design tokens with reusable foundational and gameplay components.
- Build components incrementally, incorporating accessibility and using specialized interaction libraries where justified.
- NativeWind and prebuilt UI frameworks are not adopted.
- Exact tokens, component inventory, visual identity and motion implementation remain pending.

### TA-019 — Gameplay configuration and rule versioning
**Approved: B — Versioned TypeScript configuration.**
- Centralize balancing values in typed configuration separate from gameplay functions; maintain explicit rule versions in version-controlled code.
- Record applicable rule versions alongside historical gameplay transactions and preserve originally awarded XP.
- Support alternative configurations for automated tests and simulations; defer database-managed configuration and administrative editing.
- Exact configuration schema, historical version retention and migration policies for existing characters remain pending.

### TA-020 — Gameplay module boundaries
**Approved: B — Modular monolith.**
- Organize gameplay into domain modules with explicit TypeScript contracts and independent tests; keep gameplay rules independent of React Native and Supabase.
- Use a central command orchestrator for cross-module operations and a separate persistence layer for atomic PostgreSQL transactions.
- Introduce modules incrementally with the approved MVP releases; do not adopt microservices.
- Proposed module inventory is not exhaustive; exact interfaces and dependency rules remain pending; internal communication approved in TA-021.

### TA-021 — Internal gameplay communication
**Approved: B — Hybrid orchestration and internal domain events.**
- Coordinate essential gameplay operations explicitly; use typed internal domain events for secondary effects.
- Execute required gameplay handlers synchronously within the same atomic transaction; roll back on required handler failure.
- Present visual celebrations only after server confirmation; no external message broker or asynchronous event infrastructure for MVP.
- Exact event contracts, consumer assignments, ordering and failure-handling details remain pending.

### TA-022 — Database schema and migration management
**Approved: B — Version-controlled SQL migrations.**
- Use Supabase CLI, local development database, Git-managed SQL migrations and generated TypeScript database types.
- Include constraints, indexes, security policies and database functions in migrations; use seed data for repeatable development and testing.
- Review sequential SQL migrations and test upgrades against a restored, synthetic production-like database before deployment. Keep migration tests independent of formula tests.
- Preserve existing character, quest, XP, rank, skill, campaign and history records. Keep profile, quest and campaign configuration changes backward compatible. Use deterministic seed data in development and tests.
- ORM-managed migrations are not adopted; exact schema, deployment workflow and driver remain pending; query builder approach approved in TA-023.

### TA-023 — Server-side PostgreSQL access
**Approved: B — PostgreSQL driver + typed query builder.**
- Prefer Kysely or an equivalent typed query builder for server-side repository implementations; permit parameterized raw SQL where necessary.
- Retain SQL migrations, Supabase SDK for client access and explicit atomic transactions; keep the gameplay engine database-independent.
- Validate query builder and driver compatibility with Supabase Edge Functions and transaction semantics during the Awakening proof of concept.
- Exact driver, database type mapping and repository interfaces remain pending; no full ORM adopted.

### TA-024 — Authorization and database security
**Approved: B — Row-level security + server authorization.**
- Deny access by default; enable RLS on client-exposed tables and restrict direct client writes to permitted non-authoritative data.
- Verify authentication tokens, derive player identity server-side, and enforce ownership and permission checks for gameplay commands.
- Use least-privilege database credentials; never expose privileged credentials in the mobile application.
- Implement automated cross-account isolation and unauthorized progression modification tests beginning with Awakening.
- Exact database roles, RLS policies, storage permissions, credential management and account deletion implementation remains pending; lifecycle approach approved in TA-028.

### TA-025 — Automated testing strategy
**Approved: B — Layered automated testing.**
- Introduce risk-based domain unit tests, gameplay simulations, backend/database integration tests, component tests and targeted mobile end-to-end tests alongside each playable increment.
- Prioritize progression calculations, transaction integrity, concurrency and authorization; avoid arbitrary coverage percentages.
- Preferred candidates: Vitest, Jest with React Native Testing Library, pgTAP, local Supabase, Maestro, TypeScript and ESLint; validate compatibility before finalizing tooling.
- Exact coverage expectations, backend test runner and CI quality gates remain pending.

### TA-026 — Development environments and release pipeline
**Approved: B — Three environments + automated checks.**
- Use local Expo and Supabase development, separate hosted staging and production Supabase projects, isolated credentials and synthetic/test data outside production.
- Use GitHub Actions for type checking, linting, automated tests and migration validation; use Expo EAS for builds and distribution and Supabase CLI for backend deployments.
- Introduce infrastructure incrementally during Awakening and require manual production release approval; defer full continuous deployment.
- Exact branching strategy, hosting plans, deployment scripts, release cadence and over-the-air update policies remain pending.

### TA-027 — Monitoring and diagnostics
**Approved: B — Targeted application monitoring.**
- Introduce structured backend logging, mobile crash/error reporting and targeted operational alerts beginning with Awakening.
- Prefer Sentry, Supabase Logs and TypeScript logging utilities, pending compatibility and privacy validation.
- Exclude sensitive player content, email addresses, authentication tokens and raw request payloads from diagnostics; use minimal diagnostic metadata.
- Defer product usage analytics and distributed tracing; do not adopt session recordings.
- Alert thresholds, retention periods, costs and privacy configuration remain pending.

### TA-028 — Player data lifecycle and privacy controls
**Approved: B — Self-service data ownership.**
- Provide self-service machine-readable data export and account deletion, requiring recent authentication and explicit confirmation for deletion.
- Delete associated records and uploaded media subject to documented retention requirements; disclose backup handling and collect only necessary information.
- Do not sell personal data or use it for advertising; defer advanced privacy dashboard.
- Introduce foundational handling during Awakening, extend it with each increment, and complete self-service controls before public release.
- Exact export format, deletion workflow, retention periods and legal requirements remain pending.

### TA-029 — Animation and motion architecture
**Approved: B — React Native Reanimated + built-in animation APIs.**
- Use Reanimated for sophisticated motion and built-in APIs for simple interactions where appropriate.
- Centralize reusable motion tokens and patterns; respect system reduced-motion preferences.
- Trigger gameplay celebrations only after confirmed server transactions; introduce motion incrementally.
- Defer specialized animation libraries and cinematic sequences; validate Expo compatibility.
- Exact visual effects, durations and motion design remain pending UX/UI design.

### TA-030 — Technical proof of concept and implementation readiness
**Approved: B — Focused technical proof of concept.**
- Begin Awakening with an authenticated quest completion workflow awarding XP through the shared engine and atomic PostgreSQL transaction.
- Validate high-risk architectural choices before expanding feature development; reuse validated code where practical.
- Use a functional test screen rather than polished UI. A comprehensive prototype is not required.

#### Proposed acceptance checklist (not yet validated)

**Development environment**
- [ ] Expo development build runs on physical iPhone.
- [ ] Android development build runs successfully.
- [ ] npm workspaces resolve shared packages.
- [ ] Local Supabase environment runs.

**Backend and gameplay engine**
- [ ] Shared TypeScript engine deploys to Edge Functions.
- [ ] Kysely and PostgreSQL driver operate correctly.
- [ ] Gameplay configuration is accessible server-side.
- [ ] Quest completion awards correct XP.

**Data integrity**
- [ ] Character and attribute progression update atomically.
- [ ] Historical XP records are preserved.
- [ ] Duplicate commands cannot award XP twice.
- [ ] Concurrent commands produce consistent results.
- [ ] Failed transactions roll back completely.

**Security**
- [ ] Authentication and persistent sessions work.
- [ ] Unauthorized gameplay commands are rejected.
- [ ] Players cannot access another player's data.
- [ ] Direct client XP modification is blocked.

**Mobile integration**
- [ ] TanStack Query retrieves and refreshes data.
- [ ] Read-only offline cache functions correctly.
- [ ] Reanimated works with Expo development builds.
- [ ] Reduced-motion preferences are respected.

**Development quality**
- [ ] Gameplay unit tests pass.
- [ ] Database integration and security tests pass.
- [ ] GitHub Actions executes automated checks.
- [ ] Diagnostic logging excludes sensitive information.

## Phase completion
All 30 foundational technical architecture decisions are approved. Detailed implementation choices and compatibility validation remain pending. The checklist is provisional and no tests have been executed. Existing game mechanics, game design and MVP scope are unchanged. Next proposed phase: UX/UI design.
