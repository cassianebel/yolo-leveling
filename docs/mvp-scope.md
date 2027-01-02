# YOLO LEVELING — MVP Scope and Feature Prioritization

Originally dated December 25, 2026

Companion to the [Game Design Document](game-design.md), [Technical Architecture](technical-architecture.md) and [Functional Specification](specification.md). Scope decisions determine implementation timing, not changes to approved game mechanics. This revision preserves earlier P0 commitments and deferred priorities unless explicitly amended.

## Priority framework

- P0 — Must have for MVP.
- P1 — Should have, not essential to launch.
- P2 — Could have if time permits.
- P3 — Deferred to a future release.

## MVP-001 — Foundational RPG MVP

Approved option B. Deliver a recognizable personal development RPG with simplified major gameplay systems. Build independently playable increments, favor functional depth over extensive content, and avoid unnecessary complexity. Individual feature priorities remain subject to approval.

## MVP-002 — Quest types

Approved option B: all three quest types with simplified recurrence.

### P0
- One-time quests.
- Repeatable quests.
- Daily, weekly and monthly recurring quests.
- Flexible frequency targets (e.g., three times per week).
- Default expiration of missed occurrences.
- Calendar-aligned scheduling using the device's local time zone; Monday is the default week start. Flexible-frequency targets are minimums, with no completion cap or carryover. A shortened initial flexible-frequency period is optional.
- Optional quest deadlines, overdue status, and full rewards for a late completion; overdue retention of missed recurring occurrences remains deferred.

### Later implementation (see approved backlog)
- Advanced recurrence intervals.
- Overdue occurrence retention.
- Custom week-start preferences.
- Recurrence endpoints.
- Advanced scheduling configurations.

Design the underlying data model to accommodate the approved full recurrence system. Existing game rules remain applicable to supported configurations.

## MVP-003 — Quest completion methods

Approved option C: all four completion methods.

### P0
- Simple manual completion.
- Manually recorded duration.
- Manually recorded quantities.
- Checklist completion.
- Partial progress tracking.

### P0 completion safeguards (MVP-021)
- Immediate undo on the Quest Complete screen, reversing all attributable gameplay effects and restoring the quest's pre-completion state (GM-069).
- Completion and its rewards become permanent after leaving that screen; no historical correction or reversal.

Award full quest XP only when completion requirements are satisfied; partial progress awards no XP. Timers, wearable integrations and automatic activity detection are outside this MVP scope.

## MVP-004 — XP, attribute progression, decay and attribute ranks

Approved option B: progression with decay, without advanced indicators.

### P0
- All six quest difficulty tiers and corresponding XP rewards.
- Character XP and unlimited leveling.
- Seven core attributes, independent attribute XP and unlimited leveling.
- Weighted attribute XP distribution.
- Level-dependent inactivity grace periods and qualifying activity thresholds.
- Daily attribute XP decay, attribute level loss and recovery.
- Basic inactivity status and time remaining before decay, distinguishing approaching decay from active decay. Apply the approved warning threshold: final 20% of the grace period, capped at seven days (UX-007–UX-008).

### P0 attribute rank and constellation progression (MVP-021)
- Seven independently earned attribute ranks: Dormant (1), Ignited (4), Luminous (10), Emergent (21), Radiant (35), Manifested (63), Boundless (98).
- Permanently retain the highest earned rank and corresponding constellation stage, even when numerical level and XP decay. Rank advancement confers no bonus XP, rank-specific badges or gameplay advantage.
- All seven custom animal constellations: Strength — Panther; Intelligence — Raven; Discipline — Wolf; Vitality — Snake; Creativity — Chameleon; Charisma — Peacock; Courage — Scorpion.
- One visual stage for each rank of each attribute; unlock the corresponding stage and present a basic special animated celebration only upon first attainment. Exact visual design and mapping remain open; no repeat celebration on recovery of lost levels.
- Display current numerical level, permanent rank and next unearned rank threshold where applicable.

### Later implementation (see approved backlog)
- Push notifications about approaching decay.
- Elaborate constellation and attribute rank advancement animations.
- Detailed attribute decay and recovery analytics beyond the essential attribute level history.
- Advanced decay visualizations.

All approved XP formulas, decay rates, recovery rules, attribute rank thresholds and permanence rules remain unchanged (GM-016–GM-032, GD-050–GD-054). TA-013 selects on-demand reconciliation of elapsed decay and recurrence before authoritative current-state reads and gameplay commands. Exact precision and processing boundaries remain pending.

## MVP-005 — Quest difficulty reassessment

Approved option B: complete reassessment mechanics.

### P0
- Select difficulty at quest creation and manually adjust it at any time.
- Apply difficulty changes to future completions only.
- Automatic reassessment eligibility after every 10 completions.
- Quest-specific reassessment indicators and non-blocking in-app system messages.
- Allow players to retain, increase or decrease difficulty.
- Reset completion counters according to approved rules and prevent duplicate prompts.

Difficulty never changes automatically; previously earned XP remains unaffected. Message wording and technical implementation remain open.

## MVP-006 — Attribute weight recommendations

Approved option B: manual and template-based weighting.

### P0
- Select applicable attributes and manually assign percentage weights.
- Validate that weights total 100%.
- Prepopulate predefined weights when using built-in quest templates and reuse the player's previous selection for the same quest where available.
- Allow players to override suggested weights.

### Later implementation (see approved backlog)
- Cross-quest history-based weight recommendations (reuse for the same quest is already in P0).
- Advanced rule-based and AI-powered weight recommendations.

The player retains control over attribute weights. Template content remains to be designed.

## MVP-007 — Skills and mastery

Approved option B: skill progression with mastery tiers.

### P0
- Custom skills associated with a parent attribute and assignable to quests.
- Independent skill XP, unlimited leveling and permanent progression.
- All seven approved mastery tiers (GD-031): Novice (1), Student (7), Apprentice (14), Expert (28), Master (42), Grandmaster (84), Virtuoso (144).
- Display current mastery title and progress toward the next tier, where applicable.
- Basic mastery advancement celebrations.

### Later implementation (see approved backlog)
- Skill-specific historical analytics.
- Elaborate mastery animations.

Mastery achievement badges are P0 under MVP-010. All approved skill XP formulas, allocation limits and permanent progression rules remain unchanged.

## MVP-008 — Character ranks and promotions

### P0
- Start at Awakened and retain all ten ranks and existing level thresholds.
- Automatically grant the next rank when the player meets its level threshold and completes one ordinary campaign during the current rank, in either order. No separate promotion quest is required.
- Count campaigns by completion, including those started earlier. Advance sequentially and clear campaign credit on promotion. Excess completions do not carry forward.
- Show both requirements and give occasional in-app reminders while the campaign is outstanding, including at the level threshold. Ordinary quests and leveling continue.
- Celebrate promotions and include rank and campaign credit in immediate quest undo. Earned ranks are permanent after that window.

### Later implementation (see approved backlog)
- Elaborate promotion animations.

## MVP-009 — Campaigns

Approved option B: campaigns with templates and accomplishment summaries.

### P0
- Custom campaign creation and multiple simultaneous campaigns.
- Assign quests to campaigns, respecting approved exclusive membership rules.
- Required completion targets for recurring and repeatable quests.
- Equal-weighted campaign progress, completion and permanent accomplishment history.
- Archive and delete unfinished campaigns.
- Built-in customizable campaign templates.
- Basic campaign completion celebration and accomplishment summary, including objectives completed, quest completions, character and attribute XP earned, and elapsed duration.

### Later implementation (see approved backlog)
- Campaign sequels and series.
- Personalized campaign recommendations.
- Elaborate completion animations.

All approved campaign rules remain unchanged; campaigns award no additional XP. Template content and detailed summary calculations remain open.

## MVP-010 — Achievements and rarity

Approved option B: diverse starter achievement library.

### P0
- Show locked visible achievements with names, descriptions, requirements, rarity, progress and locked badge artwork. Show one generic locked placeholder for each secret achievement.
- Unlock automatically, reveal full details, rarity, collectible badge and unlock date, and show a basic celebration. Count earned achievements against all available achievements, including secrets.
- All seven approved rarity tiers and rarity-based badge styling.
- Starter achievements across all seven planned categories, including progression milestones, basic behavioral achievements and skill mastery achievements.
- Secret introductory journey achievement (P0, confirmed by MVP-014).

### Later implementation (see approved backlog)
- Expanded achievement library, complex behavioral unlock conditions and elaborate achievement animations.

The proposed 28 achievements, category names, visibility mix, individual unlock conditions and badge artwork remain unfinalized. Rarity and badges do not affect progression.

## MVP-011 — Character vision

Approved option C: complete character vision with evolution history.

### P0
- Personal vision statement and development aspirations.
- Independent High, Medium and Low attribute priorities.
- Freely editable vision components and priority-based quest recommendations.
- Preserve previous vision versions and provide a chronological history with access to previous statements, priorities and aspirations.

### Later implementation (see approved backlog)
- Elaborate vision history visualizations.

Vision guides recommendations only and does not affect XP, decay or progression. Components remain optional beyond approved character creation requirements. Detailed version-saving rules remain open.

## MVP-012 — Quest template library and discovery

Approved option B: diverse quest library.

### P0
- Starter templates covering all seven attributes, all three quest types and all four completion methods.
- Predefined difficulty and attribute weights, with player customization.
- Filtering by attribute and difficulty, keyword search and priority-based recommendations.
- Broad coverage of real-world activities and interests.

### Later implementation (see approved backlog)
- Additional interest-based categories, featured collections, favorites, advanced search and related template suggestions.

The proposed 98 templates (14 per attribute) and individual template content remain unfinalized. Dynamic quest generation remains outside approved scope.

## MVP-013 — Historical analytics

Approved option B: essential historical analytics.

### P0
- Current character, attribute and skill levels, XP and progression indicators.
- Lifetime quest completion counts, campaign accomplishment statistics and achievement collection statistics.
- Preserve historical gameplay data from the beginning.
- Character, attribute and skill level progression charts and quest completion activity chart.
- Basic reporting periods: week, month, year and lifetime for general analytics.
- Attribute History tab with a level graph showing increases and decreases, and a chronological timeline of XP changes, level changes and rank unlocks (UX-012).
- Attribute history graph periods: 7 days, 30 days, 90 days and all time (UX-013). These are specific to the attribute detail view, not replacements for the general analytics periods.
- Attribute history timeline filters: All, Milestones, XP Earned and Decay (UX-014).

### Later implementation (see approved backlog)
- Detailed attribute decay and recovery charts beyond the essential level graph and timeline, additional advanced filtering, comparative statistics and comprehensive analytics dashboard.

Analytics remain descriptive rather than judgmental, without performance scores, streaks or additional penalties. Specific chart designs and statistical calculations remain open.

## MVP-014 — Character creation and onboarding

Approved option B: guided character creation with a simplified narrative journey.

### P0
- Character name, optional profile picture, introduction to seven attributes and attribute priority selection.
- One continuous, single-player character; no classes, avatar customization, prestige reset or gameplay restart when goals change.
- Begin as a Level 1 Awakened; basic contextual help.
- Optional narrative-driven introductory chapters and guided discovery of core gameplay mechanics.
- Introductory journey progress tracking, ability to skip and collectible introductory achievement badge.

### Later implementation (see approved backlog)
- Elaborate narrative sequences, dedicated chapter artwork, cinematic transitions and advanced interactive tutorials.

All core features remain accessible from level 1. Full character vision and aspirations can be configured after character creation, with no required periodic reviews. Tutorial and configuration activities award no XP; real-world quest completions award normal XP. Chapter names and narrative content remain unfinalized.

## MVP-015 — Character profile

Approved option B: complete hybrid profile with simplified presentation.

### P0
- Identity: character name, optional picture, rank and level.
- Statistics: character XP, attribute progression and decay status.
- Skills: skill levels, mastery titles and progression.
- Vision: statement, priorities, aspirations and evolution history.
- Legacy: achievement collection, completed campaigns and lifetime statistics.
- Growth: essential historical analytics as approved in MVP-013.
- Dedicated attribute detail screens with overview, associated skills and history tabs. Overview includes constellation artwork, description, numerical level, permanently earned rank, next-level XP progress, next rank threshold where applicable, maintenance status/countdown and development priority.
- Associated skill cards show name, level, mastery title and next-level XP progress and open the corresponding skill detail view (UX-009–UX-011).

### Later implementation (see approved backlog)
- Elaborate character sheet styling, advanced statistical visualizations and customizable profile layouts.

Profile information is progressively disclosed through the approved Status and detail view structure (UX-004, UX-009–UX-011). Final layout, visual styling, tab labels and skill detail layout remain open. Existing gameplay rules remain unchanged.

## MVP-016 — Notifications and system messages

Approved option A: in-app messages only.

### P0
- Character and attribute level advancement, rank advancement, skill mastery advancement, achievement unlocks and campaign completion.
- Difficulty reassessment prompts, approaching attribute decay warnings, quest and deadline reminders, and occasional reminders about the campaign needed for the next rank.
- Persistent in-app message center and notification category preferences.

### Later implementation (see approved backlog)
- Push notifications, background notification scheduling and custom reminder times.

The approved notification philosophy remains unchanged: meaningful progression events and actionable reminders, without unsolicited motivational messages or proactive quest recommendation notifications. Timing, wording and default settings remain open.

## MVP-017 — Gameplay dashboard and Status navigation

Approved option B: complete hybrid dashboard with simplified presentation.

### P0
- Character overview: name, rank, level and XP progress.
- All seven attributes with progression and decay indicators.
- Today's quests, available quests and completion progress.
- Active campaigns and completion percentages.
- Actionable system warnings, reminders and progress toward both rank requirements.
- Recent achievements, promotions and mastery advancements.
- Quick actions to create quests, record progress and complete quests.
- Status as the default launch destination, with persistent primary destinations Status, Quests, Log, Skills and Campaigns. Log is a central quick action (UX-001–UX-003).
- Interactive constellation-first celestial wheel showing all seven original animal constellations around the central character level. Display attribute names, numerical levels and subtle distinguishable approaching/active decay indicators; artwork reflects the highest permanently earned rank (UX-005–UX-008).
- Selecting an attribute opens its dedicated attribute detail view (UX-004–UX-011). Character vision, active campaigns and recent achievements remain accessible below the wheel (UX-015).

### Later implementation (see approved backlog)
- Customizable dashboard layouts, advanced interactive visualizations, elaborate animations and personalized dashboard widgets.

Information groupings are approved capabilities, not a requirement to place all information on a single screen. Implement progressive disclosure and the constellation-first Status hierarchy (UX-001–UX-015) with straightforward, accessible interactions. Exact screen details and visual assets remain open.

## MVP-018 — Deferred feature prioritization strategy

Approved option C: balanced, player-value-driven prioritization. Balance practical usability, engagement, personal development and RPG immersion. Preserve all approved P0 commitments.

### Deferred backlog (approved under MVP-019)

| Area | P1 — Should have | P2 — Could have | P3 — Future |
|---|---|---|---|
| Quests | Advanced recurrence intervals, overdue retention, recurrence endpoints, custom week start | Advanced scheduling configurations | Timers, wearables and automatic activity detection (candidates only) |
| Attribute weights | Cross-quest history-based recommendations | Advanced rule-based recommendations | AI-powered recommendations |
| Progression and skills | Enhanced basic celebrations | Detailed skill analytics beyond MVP-013, advanced decay visualizations, elaborate mastery, promotion, attribute rank and constellation animations | — |
| Campaigns | — | Sequels and series, personalized recommendations, elaborate completion animations | — |
| Achievements | Expanded library, enhanced unlock celebrations | Complex behavioral conditions, elaborate animations | — |
| Vision | — | Elaborate history visualizations | — |
| Quest discovery | Expanded template library | Interest categories, featured collections, favorites, advanced search, related suggestions | — |
| Analytics | — | Detailed decay and recovery charts beyond the approved attribute history, additional advanced filtering, comparative statistics, comprehensive dashboard | — |
| Onboarding | — | Dedicated chapter artwork, advanced interactive tutorials | Elaborate narrative sequences, cinematic transitions |
| Profile | Enhanced RPG styling | Advanced statistical visualizations | Customizable layouts |
| Notifications | Push notifications (including decay warnings), background scheduling, custom reminder times | — | — |
| Dashboard | — | Advanced interactive visualizations, elaborate animations | Customizable layouts, personalized widgets |

The existing individual priority assignments are approved under MVP-019; MVP-021 adds elaborate attribute rank and constellation animations to P2 and clarifies which basic history capabilities are P0. Enhanced celebrations mean polish beyond P0 basic celebrations; elaborate animations remain P2. Expanded quest content means additions beyond the approved starter library. Skill level history remains P0; only additional skill-specific analytics are deferred. Automatic activity detection, timers and wearables are unapproved future candidates, not commitments.

## MVP-019 — Deferred backlog approval

Approved option A: accept the proposed P1, P2 and P3 assignments in MVP-018. All P0 commitments remain unchanged. Priorities may be reassessed after MVP testing; unapproved future candidates remain non-commitments.

## MVP-020 — Development increments and implementation order

Approved option B: playable evolutionary increments. Each increment delivers a usable game and builds on the previous increment.

| Increment | Theme | Capabilities |
|---|---|---|
| 1 | Awakening | Passwordless authentication, basic character creation, one-time quests, XP, character and attribute leveling, attribute rank progression and stage unlock state, immediate completion undo, basic Status/dashboard, authoritative transactions and historical preservation |
| 2 | Discipline | Recurring and repeatable quests, all completion methods, attribute decay and warnings, difficulty reassessment, elapsed-time reconciliation, read-only offline access; extend undo to recurrence and decay-related effects |
| 3 | Mastery | Custom skills, skill progression, mastery titles; extend undo to skill progression and mastery changes |
| 4 | Conquest | Custom campaigns, campaign templates, campaign progression and undo of campaign outcomes |
| 5 | Ascension | Automatic rank advancement from character level and campaign completion, including progress display, reminders and undo of rank advancement |
| 6 | Discovery | Visible achievements, secret placeholders, rarity tiers, collectible badges and undo of achievement unlocks |
| 7 | Purpose | Character vision, evolution history, quest template library, personalized recommendations |
| 8 | Legacy | Historical analytics, complete character profile, lifetime statistics, attribute detail history graph and timeline with approved periods and filters |
| 9 | Immersion | Complete constellation-first Status and primary navigation, all constellation visual stages and basic rank celebrations, system message center, notification preferences, narrative onboarding, completed data export and account deletion, reduced-motion support and final polish |

Introduce supporting functionality, including historical data preservation, basic progression feedback, applicable undo effects, and the approved privacy/security safeguards as soon as the relevant gameplay systems are implemented. Use basic visual representations during early increments and complete approved visual stages and navigation by public release. The revised sequencing is an implementation-planning recommendation based on the approved scope; it does not require waiting until the listed increment to implement any capability. Recommendations remain within approved P0 scope (existing templates based on attribute priorities). All P0 commitments must be satisfied by the end of increment 9; this roadmap is not a detailed acceptance checklist or schedule.

## MVP-021 — Scope reconciliation with game design and technical architecture

### Clarifications to existing scope and approved supporting behavior

- Updated skill mastery names to the current approved GD-031 sequence; no level thresholds change.
- Explicitly carry existing deadline support, local-calendar scheduling, same-quest weight reuse, inactivity warning behavior, single continuous character and optional post-onboarding vision into P0 scope. These clarify approved mechanics underpinning existing MVP features.
- Incorporate approved technical architecture commitments: passwordless email verification and persistent sessions; account isolation; authoritative transactional gameplay and duplicate protection; preserved historical outcomes; on-demand reconciliation; offline read-only access and refresh on reconnect; self-service data export and confirmed account deletion before public release; celebrations confirmed by server and respectful of reduced motion (TA-008–TA-014, TA-017, TA-019, TA-021, TA-024, TA-028–TA-029).
- Distinguish essential historical leveling charts from deferred detailed decay/recovery analytics. Distinguish same-quest preference reuse from deferred cross-quest recommendation algorithms.

### Approved scope additions (December 25, 2026)

| Decision | MVP priority | Affected sections |
| --- | --- | --- |
| All seven attribute ranks, permanent rank/constellation stage unlocks, seven original animal constellations with all rank stages, and basic first-attainment celebrations (GD-050–GD-054) | P0 | MVP-004, MVP-017 |
| Immediate quest completion undo, complete reversal of attributable gameplay effects, and finality after leaving the Quest Complete screen (GM-069) | P0 | MVP-003, MVP-020 |
| Constellation-first Status, approved primary navigation, attribute detail tabs, essential history graph and timeline, approved ranges and filters (UX-001–UX-015) | P0 | MVP-013, MVP-015, MVP-017 |
| Elaborate attribute rank and constellation animations, beyond required basic celebrations | P2 | MVP-004, MVP-018 |

The above launch-scope decisions are approved. Prior P0 commitments and existing deferred priorities remain intact. Specific content, art assets, animation design, UX refinements, detailed validation and implementation decisions remain open, as recorded in the Game Design Document and Functional Requirements. No underlying game mechanic has been changed by this scope reconciliation.

## Planning status

MVP-001–MVP-021 are approved. MVP scope and implementation priorities are reconciled with game design and technical architecture. The Functional Requirements specification uses the corresponding scope. No additional mechanics are approved by this revision.
