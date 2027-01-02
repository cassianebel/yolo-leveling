# YOLO Leveling — Implementation Checklist

## Purpose

Use this checklist for tasks and completion status. The [MVP roadmap](docs/mvp-scope.md#mvp-020--development-increments-and-implementation-order) groups the work into nine playable increments. Use the [increment checks](docs/test-plan.md#increment-checks) before advancing to the next one.

See the [Game Design Document](docs/game-design.md) for mechanics, [Technical Architecture](docs/technical-architecture.md) for engineering decisions and [Development Environment](docs/development.md) for setup and repository layout.

The [Functional Specification](docs/specification.md) defines FR-001 through FR-160. The [Test Plan](docs/test-plan.md) covers acceptance criteria and release scenarios in sections 5 and 6.

Open requirements in section 19 of the specification block only the affected acceptance work. Do not invent answers to them or silently expand MVP scope.

## Working rules

1. Implement vertical slices that end in a usable, tested workflow.
2. Complete server authorization, transactions, history, and undo for a feature before later systems depend on it.
3. Keep gameplay formulas and domain types in `packages/game-engine`; do not put React Native or Supabase dependencies in the engine.
4. Use server-derived identity and character row locking for every authoritative gameplay command.
5. Preserve original XP, completion dates, rule versions, and outcomes in history.
6. Build against the approved Expo SDK and verify APIs against the matching Expo documentation before native-package work.
7. Run the relevant unit, integration, mobile, and security tests before marking a task complete.
8. Do not implement excluded features, future backlog items, or unresolved open decisions.

---

## 1. Repository and environment setup

### ✅ T-001. Establish the npm monorepo

Create and configure:

- Root `package.json` and shared `package-lock.json`
- npm workspaces for `apps/mobile` and `packages/game-engine`
- Root strict TypeScript configuration
- Shared scripts for typecheck, lint, test, migration validation, and mobile checks

Relevant architecture: TA-003 through TA-005.

Validation: clean install, typecheck, lint, and workspace test discovery.

### ✅ T-002. Configure development environments

Create isolated local, staging, and production Supabase configuration. Configure Expo iPhone and Android development builds and environment-specific mobile variables.

Relevant architecture: TA-026.

Validation: local app and staged app run against separate Supabase environments; production credentials are not present in the mobile bundle.

### ✅ T-003. Add the test toolchain

Add:

- Vitest for domain and command logic
- React Native Testing Library for component and form behavior
- Local Supabase integration tests
- pgTAP or equivalent database policy tests
- Maestro for targeted iPhone and Android flows
- GitHub Actions for pull-request checks

Relevant architecture: TA-025.

Validation: each test layer runs independently and through a documented root command.

### ✅ T-004. Add logging, crash reporting, and privacy-safe diagnostics

Add structured backend logging and targeted mobile crash reporting. Add allowlists that exclude email addresses, verification codes, authentication tokens, and raw gameplay payloads.

Relevant architecture: TA-027.

Validation: tests or configuration checks verify sensitive fields are absent from exported diagnostics.

---

## 2. Shared domain and server foundation

### T-005. Create the gameplay domain package

Implement typed modules for:

- Character and player state
- Seven core attributes
- Character and attribute progression
- Difficulty tiers and XP rewards
- Quests and quest instances
- Recurrence
- Skills
- Character and attribute ranks, including campaign credit for the current character rank
- Campaigns
- Achievement definitions and typed collection entries for visible locked, secret locked and unlocked achievements
- Vision and priorities
- System messages
- Command payload and result contracts

Keep the package independent of React Native and Supabase.

Validation: package has no UI or backend imports and exposes complete typed contracts.

### T-006. Centralize versioned gameplay configuration

Implement typed configuration for:

- Six difficulty XP values
- Character leveling formula
- Attribute leveling formula
- Skill leveling formula
- Attribute grace, decay, and warning rules
- Rank and mastery thresholds and a versioned campaign requirement of one completion per character rank advancement
- Attribute rank and constellation mappings

Attach a rule version to all authoritative calculations and history.

Validation: tests can substitute alternative configurations and assert no formula is duplicated.

### T-007. Create the database schema and migrations

Create migrations for player/character state, attributes, quests, recurrence state, partial progress, progression history, skills, ranks, campaigns, achievements, vision history, messages, preferences, command records, and rule versions.

Required invariants:

- Exactly one character per player
- Exactly seven fixed core attributes
- Quest weight totals exactly 100%
- Positive campaign targets
- At most one campaign membership per quest
- Durable unique command identifiers
- Append-only relevant history

Validation: clean migrations, reruns, constraints, indexes, and synthetic rollback/recovery tests.

### T-008. Enforce authorization and direct-write restrictions

Add RLS policies for player-owned reads and restrict direct writes to authoritative progression tables. Implement least-privilege server database access.

Relevant requirements: FR-003, FR-153.

Validation: signed-out and cross-account read/write tests fail; permitted non-authoritative updates continue to work.

### T-009. Implement the authoritative command orchestrator

Use a shared typed contract for the mobile client and Edge Functions. The server combines the typed payload and stable character ID with the authenticated player ID. Persist the durable command ID, payload hash, applicable rule version and authoritative result for retries.

Implement one command path that:

1. Authenticates the caller and derives the player ID server-side.
2. Checks ownership and permissions and validates required inputs using shared Zod-compatible schemas.
3. Starts a transaction and locks the character row before reading mutable gameplay state.
4. Checks for a prior command from this character. Returns the stored result on a matching retry and rejects a reused ID with a different payload.
5. Reconciles elapsed decay and recurrence for a new command.
6. Validates quest eligibility against the reconciled state.
7. Runs required handlers synchronously. Uses typed internal events for secondary effects and keeps all required effects in the transaction.
8. Persists updated state, history and the command result atomically.
9. Returns the authoritative result and updated state on success. Rolls back all changes on failure.

See TA-010 through TA-013 and TA-021 for transaction, time and event handling.

Relevant requirements: FR-153 through FR-155, FR-159.

Validation: duplicate, concurrent, mismatched-payload, rollback, and retry tests pass.

### T-010. Implement history and undo snapshots

Persist:

- Original awarded XP
- Actual completion time
- Rule and quest configuration versions
- Quest snapshots
- Level/rank transitions and prior campaign credit for rank undo
- Recurrence and campaign changes
- Achievement unlocks
- Undo relationships and finality state

Implement immediate quest-completion undo as an atomic reversal of all attributable effects.

Relevant requirements: FR-041 through FR-46, FR-147.

Validation: undo restores exact pre-completion state and becomes unavailable after leaving the completion screen.

---

## 3. Account and first playable character

### T-011. Implement passwordless authentication

Implement temporary email verification-code sign-in and persistent sessions.

Relevant requirements: FR-001 through FR-003.

Validation: valid, invalid, expired, logout, restart, signed-out, and cross-account cases pass.

### T-012. Implement character creation

Add a first-character flow for name, optional profile picture, seven-attribute education, and an independent Low/Medium/High priority for each attribute.

Initialize:

- Character level 1
- 0 character XP
- Awakened rank
- Seven attributes at level 1 and 0 XP

Relevant requirements: FR-004 through FR-005, FR-125.

Validation: exactly one character can be created and the initial state is authoritative.

### T-013. Implement the introductory journey

Create an optional, skippable, resumable journey covering quests, XP, vision, skills, mastery, and campaigns. Tutorial/configuration actions award no XP. Award the introductory achievement once only upon journey completion.

Relevant requirements: FR-008 through FR-009.

Validation: completion, skip, resume, real-world completion during the journey, and duplicate unlock cases pass.

### T-014. Implement account export and deletion

Add machine-readable self-export and recent-authentication-confirmed deletion. Clarify and disclose retention, backup, recovery, and export format before implementation acceptance.

Relevant requirements: FR-010 through FR-012.

Validation: export is complete and machine-readable; deletion removes records/media per documented policy and rejects insufficient confirmation.

---

## 4. Quest creation and discovery

### T-015. Implement quest configuration

Add custom quest creation and editing behavior only after open lifecycle decisions are clarified. Configuration includes:

- One-time, recurring, or repeatable type
- Simple, duration, quantity, or checklist completion
- Six-tier difficulty
- Deadline
- Applicable attributes
- Attribute weights totaling exactly 100%

Relevant requirements: FR-013 through FR-016, FR-021, FR-024 through FR-027.

Validation: invalid weights, missing targets, deadline, and all quest types/methods pass accepted test cases.

### T-016. Implement quest templates and discovery

Define a seed format for quest templates. Create a starter template library covering all seven attributes and supported quest types/completion methods. Add keyword search, attribute/difficulty filters, priority-based recommendations, template customization, previous difficulty suggestions, and previous/ template weight prepopulation.

Relevant requirements: FR-017 through FR-025.

Validation: template, search, filter, recommendation, override, and weight-prepopulation tests pass.

Template content and recommendation ordering remain open until finalized.

### T-017. Implement quest lifecycle and manual logging

Add primary Navigation or Quick Log actions, available quest views, manual progress logging, and unscheduled activity behavior. Any edit/archive/delete behavior must use clarified rules.

Relevant requirements: FR-047.

Validation: quests and logging actions are reachable at level 1 and preserve partial progress.

---

## 5. Recurrence and quest completion

### T-018. Implement recurrence engine

Implement daily, weekly Monday–Sunday, and monthly periods; flexible targets; partial initial periods; excess completions; missed-occurrence expiration; deadline/overdue status; and local-time-zone reconciliation.

Relevant requirements: FR-028 through FR-35.

Validation: timezone, DST, calendar boundary, first partial period, excess completion, reset, and missed-occurrence cases pass.

### T-019. Implement progress recording

Implement:

- Simple manual completion
- Duration progress
- Quantity progress
- Individual checklist progress
- Partial progress persistence
- XP withholding until full completion

Clarify units and checklist validation before final acceptance.

Relevant requirements: FR-036 through FR-040.

Validation: partial progress survives retries, never resets inactivity timers, and grants no XP.

### T-020. Implement completion and Quest Complete undo

Implement a confirmed quest-completion command that awards character XP, distributed attribute XP, selected skill XP, campaign effects, achievement effects, and history exactly once. Immediately show the Quest Complete screen with undo.

Relevant requirements: FR-041 through FR-046.

Validation: success, duplicate, interruption, rollback, and undo cases pass.

### T-021. Implement difficulty reassessment

Add manual reassessment, automatic pending reassessment after every ten completions since the last reassessment/change, quest indicators, one persistent non-blocking message, retain/increase/decrease actions, and counter reset rules.

Relevant requirements: FR-048 through FR-054.

Validation: test exactly 9, 10, and 11 completions; no duplicate prompts; only future rewards change.

---

## 6. Character, attribute, and constellation progression

### T-022. Implement character XP and leveling

Implement difficulty rewards, equal character/total attribute XP, the linear character level curve, unlimited character levels, and authoritative level display.

Relevant requirements: FR-055 through FR-062.

Validation: boundary, reward, cumulative threshold, no-cap, and permanent character XP tests pass.

### T-023. Implement attribute XP and leveling

Implement exactly seven fixed attributes, proportional allocation, independent attribute XP and levels, the approved attribute formula, zero floors, and no level cap.

Relevant requirements: FR-063 through FR-067.

Validation: 100% distribution totals exactly the quest budget; extra attributes do not increase XP.

Fractional rounding remains blocked until clarified.

### T-024. Implement attribute decay and recovery

Implement level-derived grace periods, the final-20%/seven-day warning window, the 10-XP timer reset threshold, active decay, the 2.5%-of-next-level daily formula, level recalculation, recovery, and no decay pause controls.

Relevant requirements: FR-068 through FR-077.

Validation: grace, warning, elapsed-day, DST/calendar, timer reset, floor, recovery, and character-immunity cases pass.

Exact processing boundaries remain blocked until clarified.

### T-025. Implement permanent attribute ranks and constellations

Implement permanent rank and constellation stages at levels 1, 4, 10, 21, 35, 63, and 98. Use the seven approved fixed animal mappings. Unlock celebration only on first attainment.

Relevant requirements: FR-078 through FR-083.

Validation: permanent after decay, no repeated celebration, no rewards, artwork, current level, and next threshold display pass.

---

## 7. Skills and mastery

### T-026. Implement skill management

Create custom skills with exactly one parent attribute and initialize at level 1/0 XP. Clarify and implement detail/edit/delete behavior before launch acceptance.

Relevant requirements: FR-084 through FR-085.

Validation: invalid parent or missing parent is rejected and skill creation is atomic.

### T-027. Implement quest skill assignments

Allow at most one skill per applicable attribute and multiple skills across attributes. On completion, award the full allocated parent-attribute XP to each selected skill while also awarding attribute XP.

Relevant requirements: FR-086 through FR-087.

Validation: duplicate skill selection per parent is prevented; multiple-parent skills receive full allocation.

### T-028. Implement skill leveling and mastery

Implement unlimited skill progression, the skill XP formula, permanent no-decay behavior, mastery tiers at levels 1, 7, 14, 28, 42, 84, and 144, celebrations, and predefined mastery achievement unlocks.

Relevant requirements: FR-088 through FR-092.

Validation: level boundaries, independent parent decay, permanent mastery, and undo reversal during the completion window pass.

---

## 8. Character ranks and campaigns

Implement T-030 and T-031 before T-029 so promotion can use ordinary campaign completions.

### T-030. Implement campaign creation and membership

Add scratch and template campaigns, unlimited simultaneous campaigns, exclusive quest membership, positive recurring/repeatable targets, and no ordering/prerequisites.

Relevant requirements: FR-101 through FR-106.

Validation: add/remove, second-membership, pre-add completions, and target validation cases pass.

Open campaign lifecycle decisions must be resolved before final acceptance.

### T-031. Implement campaign progress and completion

Implement equal quest weighting, proportional partial progress, completion at 100% per quest, no campaign XP, post-fulfillment quest availability, permanent completion summaries, archive/restore, and unfinished deletion.

Relevant requirements: FR-107 through FR-115.

Validation: progress, archive, restore, delete, completion summary, and undo reversal cases pass.

### T-029. Implement character ranks and promotions

Start at Awakened. Automatically grant the next rank once the character reaches its level threshold (4, 10, 18, 28, 40, 60, 84, 112, 144) and finishes one ordinary campaign during the current rank. Evaluate both conditions together after each completion. Count campaigns when they finish, even if started at an earlier rank. Allow either order and clear credit on advancement. Show both requirements, integrate campaign reminders with T-038 and celebrate promotion.

Relevant requirements: FR-093 through FR-100, FR-148 and FR-149. Depends on T-030 and T-031.

Validation: test both orders, simultaneous completion, campaigns started earlier, no carryover or skipped ranks, continued leveling, retry, immediate undo of rank and credit, permanence after finality and uncapped play at Eternal.

---

## 9. Achievements, vision, and templates

### T-032. Implement achievement evaluation and collection

Store definitions in versioned seed data. Assign visible or secret status independently of the seven rarity tiers. Keep the introductory achievement secret. Evaluate unlocks automatically on the server and return only the collection entries the player may see.

- Show a locked visible entry with its name, description, requirements, rarity, progress and locked badge artwork.
- Send one generic placeholder per locked secret. Keep identifying details and progress out of client responses, bundled assets that reveal secrets and offline caches.
- On unlock, replace the entry with full details, rarity, badge and unlock date. Celebrate once and update the earned count. Include all available secrets in the total from the start.

Relevant requirements: FR-116 through FR-123.

Verify both visibility modes before and after unlock, retry and immediate undo. Check the mobile response, cached view and collection counts. Badges remain permanent after finality and confer no gameplay bonus.

Starter content and unlock conditions remain open until finalized.

### T-033. Implement vision and priority history

Implement vision statements, aspirations, independent attribute priorities, updates, and chronological prior-version history.

Relevant requirements: FR-124 through FR-129.

Validation: updates never reset progression or alter earned XP; prior versions remain accessible.

Defaults and recommendation ordering remain open until clarified.

---

## 10. Navigation and player views

### T-034. Implement primary navigation and Status

Implement Expo Router destinations for Status, Quests, Log, Skills, and Campaigns. Make Status the default after character creation and valid subsequent launches.

Relevant requirements: FR-130 through FR-132.

Validation: navigation smoke tests pass on iPhone and Android; Log opens quick recording.

### T-035. Implement the constellation-first Status wheel

Implement an interactive wheel with all seven named animal constellations around the character level. Show each attribute name and numerical level; selecting a constellation opens attribute detail.

Relevant requirements: FR-133 through FR-134.

Validation: all seven destinations work with touch and accessibility focus.

### T-036. Implement attribute detail views

Create Overview, associated Skills, and History tabs/sections. Show artwork, description, level, permanent rank, XP progress, next rank, maintenance status, priority, skill summaries, level graph, and chronological timeline.

Relevant requirements: FR-135 through FR-140.

Validation: graph periods 7/30/90/all and timeline filters All/Milestones/XP Earned/Decay work.

### T-037. Implement profile and historical analytics

Add character profile views for vision, achievements, completed campaigns, skill mastery, and historical progression. Add lifetime counts/statistics and character/attribute/skill level and quest activity charts with week/month/year/lifetime periods.

Relevant requirements: FR-006, FR-141 through FR-147.

Validation: reports retain original XP and dates; no streak, judgment, or comparative score is exposed.

---

## 11. Messages, cache, motion, and privacy

### T-038. Implement system messages and preferences

Use typed event producers to generate and persist messages for:

- Character and attribute advancement
- Automatic rank advancement and occasional reminders while a campaign is outstanding, including at the level threshold
- Skill mastery
- Achievement unlock
- Campaign completion
- Approaching decay
- Scheduled quests
- Approaching deadlines
- Pending reassessment

Add in-app preferences for supported categories.

Relevant requirements: FR-148 through FR-152.

Validation: no unsolicited motivational or proactive recommendation messages; message center survives restarts.

Push notifications and background scheduling are excluded.

### T-039. Implement offline read-only caching

Persist only explicitly allowlisted, non-sensitive TanStack Query data in AsyncStorage. Clear cache on sign-out. Label cached data with its last-synchronized timestamp and block gameplay mutations offline.

Relevant requirements: FR-157 through FR-158.

Validation: cached views are readable offline and marked stale; reconnection refreshes before new commands are accepted.

### T-040. Implement celebrations and reduced-motion behavior

Add centralized basic celebrations for quest completion, rank, mastery, campaign, and achievement events. Trigger only after server confirmation. Respect system reduced-motion settings and keep all content/actions usable.

Relevant requirements: FR-159 through FR-160.

Validation: no celebration occurs after failed confirmation; reduced-motion smoke tests pass.

### T-041. Complete accessibility and visual polish

Add labels, focus behavior, readable contrast, target sizes, dark celestial styling, reusable components, and centralized motion and design tokens.

Validation: primary flows, forms, charts, and navigation pass mobile accessibility smoke tests.

---

## 12. Release hardening

### T-042. Add the complete acceptance regression suite

Cover every FR-001 through FR-160 with at least one executable test and recorded pass/fail result.

Minimum scenarios:

- Account and first-character setup
- All quest types and completion methods
- XP formulas and boundary crossings
- Grace, decay, permanent ranks, and recovery
- Reassessment at 9, 10, and 11 completions
- Campaign lifecycle and partial progress
- Achievement hiding and unlocking
- Duplicate submission and retry
- Atomic rollback and undo
- Cross-account and direct-write restrictions
- DST and timezone calendar boundaries
- Offline, reconnect, and reduced motion
- Export and confirmed deletion

Relevant test plan: sections 3 through 5.

### T-043. Validate migrations and staged releases

Test sequential migrations against a restored synthetic production-like dataset. Verify staged iPhone and Android builds, Edge Function deployment, local and hosted database compatibility, and manual production approval.

Validation: migrations preserve existing state/history and staged builds pass critical workflows.

### T-044. Execute release exit review

Before release:

- Verify every FR has a pass result
- Resolve or document every P0 defect
- Verify duplicate rewards, atomicity, decay, timezone, undo, and offline tests
- Verify no explicit exclusion is implemented
- Confirm open requirements have separate approved acceptance criteria before promotion
- Produce one iPhone and one Android release candidate

Relevant test plan: section 6.

---

## Open decision gates

Before implementation acceptance, finalize these items in versioned specifications:

| Gate            | Required clarification                                                                                       |
| --------------- | ------------------------------------------------------------------------------------------------------------ |
| Quest lifecycle | Editable fields, validation, archive/delete behavior, unscheduled logging, and edits during partial progress |
| Completion      | Duration/quantity units, checklist rules, confirmation behavior, undo interruption                           |
| Recurrence      | Exact boundaries and timezone transitions                                                                    |
| XP precision    | Fractional allocation and rounding                                                                           |
| Decay precision | Initial timer, elapsed-day boundaries, grace changes, and warning rounding                                   |
| Skills          | Edit/delete behavior and parent changes                                                                      |
| Campaigns       | Empty campaigns, membership changes, archive/delete behavior, and summary calculations                       |
| Content         | Templates, achievement conditions/rarity, mastery badges, introduction, and constellation artwork            |
| Vision          | Defaults, save rules, and recommendation ordering                                                            |
| Analytics       | Metrics, defaults, periods, and view organization                                                            |
| Notifications   | Timing, wording, defaults, and preferences                                                                   |
| Accounts        | Code expiration, recovery, export format, deletion retention and backups                                     |

Deferred features remain outside this plan.

## Delivery order

1. T-001 through T-010 — repository, server, transaction, history, and undo foundation
2. T-011 through T-014 — authentication and character lifecycle
3. T-015 through T-021 — quest discovery, recurrence, completion, and reassessment
4. T-022 through T-025 — character and attribute progression
5. T-026 through T-028 — skills and mastery
6. T-030, T-031, T-029, T-032, T-033 — campaigns, ranks, achievements, and vision
7. T-034 through T-041 — navigation, views, messages, offline, and UX
8. T-042 through T-044 — acceptance coverage and release hardening
