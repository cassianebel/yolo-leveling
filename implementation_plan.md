# YOLO Leveling Implementation Plan

## 1. Objective

Implement the MVP defined by `spec.md`, the reconciled MVP scope, and the approved technical architecture. Deliver each increment as a usable, testable application while preserving authoritative progression, historical records, privacy, and the ability to undo immediate quest completions.

Primary implementation references:

- `spec.md` — stable functional requirements FR-001 through FR-160
- `test_plan.md` — acceptance criteria and release exit checks
- `YOLO_Leveling_MVP_Scope_v0.21.md` — P0 scope and nine-increment roadmap
- `YOLO_Leveling_Technical_Architecture_v0.30.md` — approved architecture decisions

The open requirements in `spec.md` are implementation inputs that require final decisions. Do not silently promote deferred features or unresolved details into MVP behavior.

## 2. Architecture summary

- React Native with Expo and Expo Router
- TypeScript strict mode
- npm workspaces
- Supabase Auth and PostgreSQL
- Supabase Edge Functions for authoritative gameplay commands
- Shared `packages/game-engine` domain logic
- TanStack Query for server state and persistent read-only cache
- React Hook Form and Zod for forms and runtime validation
- React Native StyleSheet and custom components
- React Native Reanimated for approved motion
- PostgreSQL migrations, RLS, character-row locking, and durable command identifiers
- Hybrid current-state and historical records
- On-demand reconciliation of decay and recurring periods
- Offline read-only viewing only
- GitHub Actions for checks and EAS/Supabase for delivery

The mobile application and Edge Functions must share typed gameplay contracts and configuration. Gameplay rules must not depend on React Native or navigation.

## 3. Repository structure

Create the initial monorepo structure:

```text
apps/mobile/
packages/game-engine/
supabase/
  migrations/
  functions/
  seed/
.github/workflows/
package.json
package-lock.json
tsconfig.base.json
```

Recommended mobile organization:

```text
apps/mobile/
  app/                    # Expo Router layouts and route entries
  src/
    features/             # account, quests, skills, campaigns, profile
    components/           # reusable UI
    design/               # tokens and foundational components
    api/                  # Supabase reads and command clients
    cache/                # query and offline configuration
    forms/                # shared form infrastructure
    providers/            # auth, query, and app providers
```

Gameplay engine organization:

```text
packages/game-engine/
  src/
    config/
    domain/
      character/
      attributes/
      quests/
      recurrence/
      skills/
      ranks/
      campaigns/
      achievements/
      vision/
      analytics/
      notifications/
    commands/
    events/
    replay/
    validation/
    types/
```

Keep dependencies one-directional: UI calls command clients or repositories; commands call the engine and persistence; the engine has no UI or Supabase dependencies.

## 4. Cross-cutting foundations

### 4.1 Tooling and environments

1. Configure npm workspaces and strict TypeScript for the root and both workspaces.
2. Add Expo development builds for iPhone and Android.
3. Configure local, staging, and production Supabase projects with isolated credentials.
4. Add Vitest, React Native Testing Library, Supabase integration tests, pgTAP, and Maestro where compatible.
5. Add ESLint, formatting, type-checking, migration validation, and test scripts.
6. Configure GitHub Actions to run checks on every pull request.
7. Configure Expo EAS and Supabase deployment with manual production approval.
8. Add structured logging and privacy-safe Sentry/crash reporting.

### 4.2 Database and identity

Create migrations for:

- Player and character identity
- Seven fixed attributes
- Skills
- Quests and quest instances
- Current recurring/partial progress state
- Completion and XP history
- Character and attribute rank state, including campaign credit for the current character rank
- Campaigns and campaign objective progress
- Achievements
- Vision and priority history
- System messages and notification preferences
- Durable gameplay command records

All player-owned tables must use RLS. Gameplay progression tables must not permit direct client writes. Add ownership and cross-account isolation tests.

### 4.3 Gameplay command infrastructure

Implement a central command contract with:

- Server-derived player identity
- Stable character identifier
- Durable unique command identifier
- Typed command payload
- Payload hash
- Applicable rule version
- Idempotency result
- Atomic transaction result

Before applying an authoritative mutation:

1. Authenticate the caller.
2. Verify character ownership and permissions.
3. Validate quest eligibility and required inputs.
4. Lock the character row.
5. Reconcile elapsed time.
6. Reject reused command identifiers with mismatched payloads.
7. Execute and persist the command plus all required effects atomically.
8. Return the authoritative result and updated state.

Required handlers execute synchronously. Secondary handlers use typed internal events but must not introduce non-transactional required effects.

### 4.4 State and history

Maintain current state and append immutable gameplay history in the same transaction. Store:

- Original awarded XP
- Actual completion time
- Rule/configuration version
- Quest configuration snapshot
- Level and rank transitions and pre-completion campaign credit for undo
- Recurrence advancement
- Campaign changes
- Achievement unlocks
- Undo relationship and finality state

Do not overwrite historical outcomes when balancing or quest settings change.

### 4.5 Form and cache foundations

- Share Zod-compatible schemas between client and server where practical.
- Use React Hook Form for substantial forms.
- TanStack Query owns server state; React state remains local.
- Cache only explicitly allowlisted, non-sensitive data.
- Persist only eligible read-only cached state.
- Clear cached account data on sign-out.
- Identify offline data with a last-synchronized timestamp.

### 4.6 Motion and accessibility

- Define centralized motion tokens and basic reusable celebrations.
- Trigger celebrations only after server confirmation.
- Respect system reduced-motion preferences.
- Ensure all primary navigation and gameplay actions remain usable with reduced motion.
- Include labels, focus behavior, readable contrast, and target sizes in foundational components.

## 5. Increment plan

### Increment 1 — Awakening

**Goal:** complete an authenticated quest that creates authoritative progression.

Implement:

- Passwordless email authentication and persistent sessions
- Character creation, name, optional picture, seven attributes and priority setup
- Initial state: level 1, zero character XP, Awakened rank, all attributes level 1/0 XP
- One-time quests
- Simple completion
- Character XP and attribute XP
- Character and attribute leveling
- Attribute rank and constellation stage state
- Immediate completion undo
- Basic historical XP/completion records
- Basic Status dashboard
- Atomic gameplay commands and character locking
- Duplicate command protection
- Basic RLS and cross-account isolation tests

Technical proof-of-concept exit:

- Quest completion updates character and attribute state atomically.
- Duplicate and concurrent submissions award XP once.
- Failed transactions leave authoritative state unchanged.
- Undo restores the pre-completion progression and quest state.
- iPhone and Android development builds run against local Supabase.

Primary requirements: FR-001 through FR-012, FR-013 to a limited one-time/simple scope, FR-036, FR-041 through FR-047, FR-055 through FR-083, FR-130, FR-142, FR-153 through FR-160.

### Increment 2 — Discipline

**Goal:** complete scheduling and maintenance systems.

Implement:

- Repeatable quests
- Daily, weekly, and monthly recurring quests
- Flexible frequency targets and period reset
- Default missed-occurrence expiration
- Deadline and overdue status
- Duration, quantity, and checklist progress
- Partial progress persistence
- Difficulty reassessment after ten completions
- Difficulty suggestions and saved selections
- Attribute weights and 100% validation
- Attribute decay, grace periods, warning states, and recovery
- Local-timezone period reconciliation
- Read-only offline cache
- Undo of recurrence and attribute maintenance effects

Primary requirements: FR-014 through FR-035, FR-037 through FR-040, FR-048 through FR-077, FR-147, FR-156 through FR-158.

### Increment 3 — Mastery

**Goal:** add independent skill progression and mastery.

Implement:

- Custom skills with exactly one parent attribute
- Skill level 1 with zero XP
- Quest-to-skill assignment
- Full parent attribute XP allocation to selected skills
- Unlimited independent skill progression
- Mastery titles and permanent mastery state
- Basic mastery celebration
- Skill detail and attribute skills views
- Undo of skill XP, level, and mastery effects
- Mastery achievement evaluation

Primary requirements: FR-084 through FR-092 and related undo/accounting requirements.

### Increment 4 — Conquest

**Goal:** add campaigns and campaign templates.

Implement:

- Custom and template-based campaigns
- Unlimited simultaneous active campaigns
- Exclusive campaign quest membership
- Required completion targets
- Equal-weight campaign progress
- Automatic campaign completion
- Campaign celebration and summary
- Archive/restore/delete behavior
- Completed campaign permanence
- Undo of campaign progress and completion

Primary requirements: FR-101 through FR-115.

Finalize open campaign progress and summary calculation details before the increment exit.

### Increment 5 — Ascension

**Goal:** recognize level progression and ordinary campaign completion together.

- Preserve the ten ranks and their thresholds. Configure one completed campaign per advancement.
- Count any campaign finished during the current rank, even if started earlier. Keep that credit until promotion. Do not carry excess completions forward.
- Evaluate both conditions after quest and campaign changes in the same transaction. Automatically award and celebrate one rank when both hold, regardless of order. Continue ordinary leveling while waiting and after Eternal.
- Show both conditions and issue occasional in-app reminders if the campaign is outstanding, including at the level threshold.
- Restore previous rank and credit on immediate undo. Preserve earned rank after finality and prevent duplicate awards on retry.

Primary requirements: FR-093 through FR-100, FR-148 and FR-149. Depends on Conquest.

### Increment 6 — Discovery

**Goal:** add hidden achievements and collectible rarity.

Implement:

- Starter achievement library
- Typed achievement condition evaluators
- Automatic unlocks
- Hidden undiscovered achievements
- Unlocked collection and count
- Seven rarity tiers
- Rarity-styled badges
- Basic unlock celebration
- Permanent unlock state
- Undo of achievement unlock effects

Primary requirements: FR-116 through FR-123.

Final achievement names, conditions, and artwork are content inputs; implement a versioned seed/data format so content can evolve without changing engine code.

### Increment 7 — Purpose

**Goal:** implement vision and quest discovery.

Implement:

- Vision statement and aspirations
- Low/Medium/High priorities
- Vision update and chronological history
- Priority-based template recommendations
- Starter template library
- Template customization
- Keyword search and attribute/difficulty filters
- Same-quest difficulty and weight preferences
- Template seed format

Primary requirements: FR-017 through FR-025, FR-124 through FR-129.

Finalize open template content and recommendation ordering before public release.

### Increment 8 — Legacy

**Goal:** complete profile and historical analytics.

Implement:

- Complete character profile
- Lifetime quest/campaign/achievement/progression statistics
- Character, attribute, and skill level charts
- Quest completion activity chart
- Week/month/year/lifetime analytics
- Attribute overview, skills, and history tabs
- History graph ranges: 7, 30, 90 days, all time
- Timeline filters: All, Milestones, XP Earned, Decay
- Historical activity list

Primary requirements: FR-006, FR-132, FR-135 through FR-147.

Do not implement deferred advanced decay analytics or comparative scoring.

### Increment 9 — Immersion and release readiness

**Goal:** deliver the complete launch experience and privacy controls.

Implement:

- Constellation-first Status wheel
- All primary destinations
- Attribute detail navigation
- All constellation rank stages and basic advancement celebrations
- System message center
- Notification category preferences
- Optional skippable introductory journey
- Introductory achievement
- Machine-readable data export
- Confirmed account deletion
- Persistent session and account lifecycle behavior
- Reduced-motion support
- Final UI polish and accessibility pass

Primary requirements: FR-008, FR-009, FR-011, FR-012, FR-130, FR-131, FR-133, FR-134, FR-141, FR-148 through FR-152, FR-160.

Before public release, complete self-service deletion/export and disclose exact retention behavior.

## 6. System message design

Implement message categories with typed event producers:

- Character level advancement
- Attribute level advancement
- Rank advancement and reminders about outstanding campaign requirements
- Skill mastery advancement
- Achievement unlock
- Campaign completion
- Approaching attribute decay
- Scheduled quest availability
- Approaching deadline
- Difficulty reassessment

The message center persists messages. Notification preferences control supported in-app categories. Do not generate unsolicited motivational or proactive recommendation notifications.

## 7. Data migration and compatibility strategy

- Use sequential, reviewed SQL migrations.
- Seed only deterministic development and test data.
- Preserve existing character, quest, XP, rank, skill, campaign, and history records.
- Store the gameplay rule version with historical transactions.
- Make migrations and engine formulas independently testable.
- Validate migrations against a restored synthetic production-like dataset before promotion.
- Make profile, quest, and campaign configuration changes backward compatible.

## 8. Testing plan

For each increment:

1. Add domain unit tests for formulas and transitions.
2. Add database integration tests for transactions and state/history consistency.
3. Add command tests for authorization, validation, deduplication, rollback, and retry.
4. Add component tests for forms and progression views.
5. Add targeted mobile end-to-end tests for critical workflows.
6. Add cross-account and direct-write security tests.
7. Run release-candidate scenarios from `test_plan.md`.

Minimum integration coverage:

- XP, level, rank, decay, skill, campaign, and achievement formulas
- Character-level serialization
- Duplicate and retry submissions
- Atomic rollback and undo reversal
- Repeated recurring completions and period resets
- Timezone and calendar boundaries
- Offline cached reads and reconnection refresh
- Reduced-motion behavior
- Unauthorized reads and mutations
- Export and confirmed deletion

## 9. Quality gates

Do not merge or promote an increment unless:

- Strict TypeScript and lint checks pass.
- Relevant domain and integration tests pass.
- Database migrations apply cleanly from an existing test database.
- Authoritative gameplay mutations remain transactional.
- Duplicate and concurrent completion tests pass.
- Unauthorized access tests pass.
- Historical outcomes remain unchanged by later configuration changes.
- The increment's mapped FR requirements have recorded pass/fail results.
- The mobile UI works on iPhone and Android test builds.

Release may proceed only when all exit criteria in `test_plan.md` are met.

## 10. Open decisions before or during implementation

Resolve these items before detailed acceptance testing for the affected increment:

- Quest editing, archiving, deletion, and unscheduled logging behavior
- Duration/quantity units and checklist validation
- Exact recurrence boundaries and timezone transition handling
- Fractional XP precision and attribute weight rounding
- Exact decay processing and grace-period boundary behavior
- Skill editing and deletion behavior
- Campaign editing, membership changes, and summary calculations
- Starter template and achievement content
- Vision defaults and recommendation ordering
- Analytics metric definitions
- Notification timing and wording
- Export format, code expiry, account recovery, deletion retention, and backup handling

Track decisions in versioned specifications before implementation. Do not infer them from open/unapproved alternatives.

## 11. Delivery sequence

Recommended execution order:

1. Foundational tooling and environments
2. Database and authorization
3. Gameplay command infrastructure
4. Awakening
5. Discipline
6. Mastery
7. Conquest
8. Ascension
9. Discovery
10. Purpose
11. Legacy
12. Immersion and release hardening

This sequence may overlap implementation work, but every increment must close its authoritative transaction, undo, history, and security behavior before depending on later systems.
