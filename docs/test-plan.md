# YOLO Leveling Test Plan

## 1. Purpose and scope

This plan defines acceptance criteria for the 160 MVP functional requirements FR-001 through FR-160 in the [Functional Specification](specification.md). It verifies externally observable behavior, not a particular implementation.

- All requirements are MVP/P0 unless the requirement itself states otherwise.
- “Pass” means the player-visible result, persisted state, and subsequent behavior all agree.
- Tests should cover successful, invalid, boundary, retry, timezone, offline, and undo cases where relevant.
- Open requirements listed in the [Functional Specification](specification.md) are excluded until they are clarified and receive final acceptance criteria.

## 2. Test environment and baseline

- Test as a signed-in player and as an unauthorized or signed-out user.
- Use controlled dates and time zones for recurrence, deadlines, grace periods, and decay.
- Start from a newly created character unless a test explicitly sets prior state.
- Verify server-authoritative state after UI actions and after simulated disconnect/reconnect.
- Use the approved formulas:
  - Character level XP step: `250 + 50 * (L - 1)`; cumulative threshold: `250 * (L - 1) + 25 * (L - 1) * (L - 2)`.
  - Attribute level XP step: `50 + 10 * (L - 1)`; cumulative threshold: `50 * (L - 1) + 5 * (L - 1) * (L - 2)`.
  - Skill XP step: `25 + 5 * (L - 1)`; cumulative threshold: `25 * (L - 1) + 2.5 * (L - 1) * (L - 2)`.
  - Attribute grace period: `min(90, 14 + (L - 1))` days.
  - Attribute daily decay: `2.5% * (50 + 10 * (L - 1))` XP.
- Stop and report unresolved-boundary differences described in the [Functional Specification](specification.md) rather than inventing requirements.

### Increment checks

Use the [MVP roadmap](mvp-scope.md#mvp-020--development-increments-and-implementation-order) for scope and the [implementation checklist](../plan.md) for tasks. The ranges below identify the primary checks for each increment. For features delivered in stages, record which behavior was tested and leave later checks open until implemented.

| Increment | Primary requirements | What to demonstrate |
| --- | --- | --- |
| 1. Awakening | FR-001–012, 013–015 (simple one-time scope), 036, 041–047, 055–083 (initial progression), 130, 142, 153–160 as applicable | On iPhone and Android builds using local Supabase, sign in, create a character and finish a quest. Verify atomic character and attribute XP, one award under concurrent retries, no changes after failure and full immediate undo. See TA-030 in the [architecture](technical-architecture.md). |
| 2. Discipline | FR-014–035, 037–040, 048–077, 147, 156–158 | Exercise repeatable and recurring quests, targets, partial progress, deadlines, reassessment, weights, decay and recovery across local period boundaries. Verify offline reads, reconnect and undo of maintenance and recurrence effects. |
| 3. Mastery | FR-084–092, 041–046 | Verify skill selection, full parent XP allocation, mastery progression, skill views, achievement evaluation and undo. |
| 4. Conquest | FR-101–115 | Verify custom and template campaigns, exclusive membership, equal weighting, completion summaries, archive, restore, deletion and undo. Resolve open calculation rules before acceptance. |
| 5. Ascension | FR-093–100, 148–149 | Complete the campaign and level requirements in either order or together. Check reminders, exactly one promotion, no carryover, retry and restoration of rank and campaign credit on undo. |
| 6. Discovery | FR-116–123 | Verify visible progress, secret placeholders, automatic unlocks, rarity badges, counts, celebrations and undo. |
| 7. Purpose | FR-017–025, 124–129 | Verify vision history, priorities, template search and customization, saved choices and recommendation order against approved content. |
| 8. Legacy | FR-006, 132, 135–147 | Verify profile and lifetime statistics, level and activity charts, period selectors, attribute detail tabs and filtered history against original records. |
| 9. Immersion | FR-008–009, 011–012, 130–134, 141, 148–152, 160 | Verify navigation, constellation stages, onboarding, messages, preferences, accessibility, reduced motion, account export, deletion and retention disclosures. Run the full release suite. |

Before merging or promoting an increment, record pass/fail results for its implemented requirements. Run strict type checks, lint, domain tests, integration tests, mobile component tests and relevant end-to-end flows on iPhone and Android. Exercise the applicable scenarios in section 5.

For gameplay changes, check authorization, cross-account isolation, direct-write restrictions, payload validation, concurrency, duplicate submissions, rollback and undo. Verify migrations against an existing test database and confirm that rule or configuration changes preserve historical outcomes. Complete the transaction, history, undo and security checks before another increment depends on that behavior.

## 3. Acceptance criteria

### 3.1 Account and character management

| ID | Acceptance criteria |
| --- | --- |
| FR-001 | Entering a valid email requests a temporary code; the code authenticates that address, and an invalid or expired code is rejected. |
| FR-002 | A valid authenticated session remains active after app launch/restart until logout or invalidation. |
| FR-003 | A signed-out or other-account user cannot read or change private data or perform gameplay operations for the player account. |
| FR-004 | A first-time player can create exactly one character, enter a name, optionally add a picture, learn about all seven attributes, and select a priority for each. |
| FR-005 | A new character starts at character level 1, 0 character XP, Awakened rank, and every core attribute at level 1 with 0 XP. |
| FR-006 | The profile shows name, optional picture, rank, level, XP, seven attributes, skills, vision, and accomplishments. |
| FR-007 | Core quest, skill, campaign, progression, and history capabilities are reachable at level 1, subject only to explicit earned eligibility. |
| FR-008 | The introduction is optional and skippable, tracks completed sections, resumes contextually, and covers quests, XP, vision, skills, mastery, and campaigns. |
| FR-009 | Completing the journey awards the introductory achievement; tutorial/configuration actions award no XP; real-world quest completions award normal XP. |
| FR-010 | Goals or interests may change without character recreation, class selection, prestige reset, or progression restart. |
| FR-011 | The player can export their data through the app and obtain a complete, machine-readable file containing self-owned data. |
| FR-012 | Deletion requires current/recent authentication and explicit confirmation, then removes player records and uploaded media under the disclosed retention policy. |

### 3.2 Quest creation and discovery

| ID | Acceptance criteria |
| --- | --- |
| FR-013 | A custom quest can be created with a completion method, difficulty, one or more applicable attributes, and 100%-totaling XP weights. |
| FR-014 | Quest creation supports one-time, recurring, and repeatable quest types. |
| FR-015 | A one-time quest cannot be legitimately completed again after its first successful completion. |
| FR-016 | A repeatable quest has no schedule, completion cap, cooldown, or diminishing reward; every eligible completion uses normal rewards. |
| FR-017 | A built-in template can be selected and customized before it is added as a quest. |
| FR-018 | The starter library provides entries for all seven attributes, one-time/recurring/repeatable types, and simple/duration/quantity/checklist methods. |
| FR-019 | Keyword search finds matching templates, and attribute/difficulty filters return only matching templates. |
| FR-020 | Templates are recommended based on configured attribute priorities, while other templates and custom quest creation remain accessible. |
| FR-021 | All six tiers—Trivial, Easy, Moderate, Hard, Very Hard, Exceptional—are available with XP values and usable selection guidance. |
| FR-022 | The UI suggests the prior difficulty for the same quest; otherwise it uses the template default; if neither exists, manual selection is available. |
| FR-023 | The player can accept or override a difficulty suggestion and the final choice is retained for future matching-quest suggestions. |
| FR-024 | The player can select multiple attributes and weights, and saving requires the weights to sum exactly to 100%. |
| FR-025 | Prior weights or template weights prepopulate when available and are editable; otherwise manual allocation is available. |
| FR-026 | Saving or updating is rejected when selected attribute weights do not equal 100%, with the invalid total identified. |
| FR-027 | An optional deadline can be set; a missed deadline shows overdue status but does not fail the quest, reduce reward, or prevent completion. |

### 3.3 Recurrence and scheduling

| ID | Acceptance criteria |
| --- | --- |
| FR-028 | Daily, weekly, and monthly recurring quests support scheduled periods and player-defined flexible targets. |
| FR-029 | Scheduled occurrences become available at their configured calendar times and remain eligible for completion. |
| FR-030 | A flexible quest may complete above its period target and each completion awards normal rewards. |
| FR-031 | Flexible completion counts reset at each new period, excess completions do not carry forward, and prior XP remains. |
| FR-032 | Daily periods use local calendar days, weekly periods use Monday–Sunday, and monthly periods use calendar months. |
| FR-033 | Starting in an incomplete period permits optional completions with normal XP; the full configured target begins in the next full period. |
| FR-034 | Missed occurrences expire at scheduling-period end without XP deduction or additional penalty. |
| FR-035 | Availability, deadlines, and periods use the current device timezone while existing completion dates and XP remain intact. |

### 3.4 Quest progress, logging, and completion

| ID | Acceptance criteria |
| --- | --- |
| FR-036 | A simple-completion quest can be marked complete and becomes complete only after a successful confirmed operation. |
| FR-037 | Duration progress can be added against a configured target and XP is withheld until the target is fully reached. |
| FR-038 | Quantity progress can be added against a configured target and XP is withheld until the target is fully reached. |
| FR-039 | Checklist items can be completed individually and the quest completes only when every required item is complete. |
| FR-040 | Partial progress remains saved, grants no completion XP, and does not reset an attribute inactivity timer. |
| FR-041 | Successful completion awards configured character XP, all attribute XP, selected skill XP, campaign state changes, achievements, and history entries once. |
| FR-042 | Duplicate submissions and retries from interrupted communication produce one reward and one completion outcome. |
| FR-043 | Later quest edits or balancing-rule changes do not retroactively change previously awarded XP or completed outcomes. |
| FR-044 | Immediately after confirmation, the Quest Complete screen appears and offers undo for the completion. |
| FR-045 | Quest Complete undo reverses all completion effects: XP, levels, ranks, achievements, campaign progress, timers, history, recurrence, and quest state. |
| FR-046 | Leaving Quest Complete makes the completion permanent and historical records provide no edit or reversal action. |
| FR-047 | Quests and manual logging/progress/completion actions are reachable from primary navigation or quick actions. |

### 3.5 Quest difficulty reassessment

| ID | Acceptance criteria |
| --- | --- |
| FR-048 | The player can manually open reassessment and change a quest difficulty at any time. |
| FR-049 | Exactly every ten successful completions since the last reassessment or manual difficulty change create one pending reassessment. |
| FR-050 | A pending reassessment is visible on the quest and as a non-blocking in-app message; normal quest use continues. |
| FR-051 | Reassessment lets the player retain/increase/decrease difficulty and never changes difficulty automatically. |
| FR-052 | Reviewing reassessment clears both prompts and resets its counter; manual difficulty change also resets the counter. |
| FR-053 | Only one reassessment prompt exists for a quest while a reassessment remains pending. |
| FR-054 | A difficulty change alters future completion rewards only and leaves prior XP and history unchanged. |

### 3.6 Experience points and character leveling

| ID | Acceptance criteria |
| --- | --- |
| FR-055 | On full completion, XP equals the selected tier: 10/20/30/50/80/130 character XP and the same total attribute XP. |
| FR-056 | A quest completion adds equal character XP and total attribute XP, with no loss due to attribute allocation. |
| FR-057 | Attribute XP is split proportionally by weights and always totals the quest's base attribute XP budget. |
| FR-058 | Character XP is cumulative and independent of attribute XP and skill XP. |
| FR-059 | Character level is the highest level whose cumulative threshold is met and advances whenever XP crosses thresholds. |
| FR-060 | Character XP and levels can continue beyond level 144 or any other fixed threshold; no prestige reset is required. |
| FR-061 | Character level, earned XP, and progress to the next level are visible and numerically accurate. |
| FR-062 | Permanent character XP and levels do not decrease from inactivity, decay, or missed quests. |

### 3.7 Attribute progression and maintenance

| ID | Acceptance criteria |
| --- | --- |
| FR-063 | Exactly Strength, Intelligence, Discipline, Vitality, Creativity, Charisma, and Courage exist as core attributes. |
| FR-064 | Each core attribute has independent XP, numerical level, and inactivity/maintenance state. |
| FR-065 | Attribute level updates to the highest level satisfied by cumulative XP using the approved attribute formula. |
| FR-066 | Attributes have no fixed level cap and may level independently above the character level. |
| FR-067 | Only relevant quest awards add attribute XP; character leveling grants no manual attribute points. |
| FR-068 | Each attribute grace period equals `min(90, 14 + (L - 1))` days for its current level. |
| FR-069 | An award of at least 10 XP to an attribute resets its timer and stops active decay; awards below 10 XP add XP but do not reset it. |
| FR-070 | After grace expires, applicable decay days subtract 2.5% of the current next-level XP requirement per day. |
| FR-071 | Decay recalculates the numerical level and may lower it when cumulative XP falls below prior thresholds. |
| FR-072 | Attribute XP does not fall below zero and numerical level does not fall below 1. |
| FR-073 | Decay changes only the affected attribute and never character XP/rank or skill XP. |
| FR-074 | Standard quest XP restores lost attribute XP with no recovery multiplier or bonus. |
| FR-075 | No global or individual decay-pause control is present or effective. |
| FR-076 | Every attribute view shows level, XP progress, maintenance state, and remaining grace time where applicable. |
| FR-077 | The warning begins in the final 20% of grace, capped at seven days, and is distinct from active decay. |

### 3.8 Attribute ranks and constellation progression

| ID | Acceptance criteria |
| --- | --- |
| FR-078 | Each attribute receives permanent ranks at highest-ever levels: Dormant 1, Ignited 4, Luminous 10, Emergent 21, Radiant 35, Manifested 63, Boundless 98. |
| FR-079 | Attribute rank and constellation stage remain earned after numerical level decreases due to decay. |
| FR-080 | First achievement of a rank unlocks the matching constellation stage and shows a special advancement celebration. |
| FR-081 | Reaching or recovering a previously earned rank does not repeat celebration and grants no XP or gameplay benefit. |
| FR-082 | The attribute uses its fixed animal—Panther, Raven, Wolf, Snake, Chameleon, Peacock, or Scorpion—and artwork for its highest rank. |
| FR-083 | Attribute display shows current numerical level, earned rank, and next unearned rank threshold where applicable. |

### 3.9 Skills and mastery

| ID | Acceptance criteria |
| --- | --- |
| FR-084 | A custom skill can be created with exactly one of the seven core attributes. |
| FR-085 | A new skill starts at level 1 with zero XP regardless of prior real-world experience. |
| FR-086 | A quest may select at most one skill per applicable attribute, but may select skills from multiple attributes. |
| FR-087 | On completion, every selected skill receives the full XP allocated to its parent attribute, without affecting character XP or reducing attribute XP. |
| FR-088 | Skill XP and level are independent, and level advancement uses the approved skill cumulative formula. |
| FR-089 | Skills level indefinitely and neither XP nor levels decay, even if the parent attribute decays. |
| FR-090 | Skill mastery titles unlock permanently at levels 1, 7, 14, 28, 42, 84, and 144 in Novice through Virtuoso order. |
| FR-091 | A skill view shows level, XP progress, current mastery title, and next mastery threshold where applicable. |
| FR-092 | First mastery-tier advancement shows celebration and unlocks applicable predefined achievements without XP or progression bonuses. |

### 3.10 Character ranks and promotions

| ID | Acceptance criteria |
| --- | --- |
| FR-093 | The ten ranks exist in order starting Awakened and continuing Seeker, Pathfinder, Adept, Vanguard, Paragon, Ascendant, Sovereign, Transcendent, Eternal. |
| FR-094 | For levels 4, 10, 18, 28, 40, 60, 84, 112 and 144, verify campaign credit alone one level below and level alone at threshold both leave rank unchanged. Meeting the other condition promotes immediately. |
| FR-095 | A custom campaign or a campaign from a template qualifies, including one started at a prior rank. No special challenge is requested. |
| FR-096 | Finish two campaigns before level 4. At level 4 earn Seeker with 0/1 toward Pathfinder. At level 10 require a new campaign. History retains both earlier completions. |
| FR-097 | If the final campaign quest also reaches the threshold, grant and celebrate one rank exactly once, including on retry. At level 12 an Awakened player needs two distinct sequential completions to reach Pathfinder. |
| FR-098 | Ordinary quests and character XP/leveling remain available while promotion is pending and no attribute-level gate is imposed. |
| FR-099 | Undo the triggering quest and verify prior rank and credit return, including 1/1 when an earlier campaign qualified. Undoing a campaign completion that supplied the only credit restores 0/1. After finality, inactivity, decay and missed quests never demote. |
| FR-100 | Show current rank, next threshold and 0/1 or 1/1 campaign progress. At Eternal no further requirements or rank reminders appear and leveling continues. |

### 3.11 Campaigns

| ID | Acceptance criteria |
| --- | --- |
| FR-101 | A campaign can be created from scratch or by customizing a built-in campaign template. |
| FR-102 | Quests can be grouped into a campaign as a larger objective with no ordering or prerequisites. |
| FR-103 | The player can run unlimited simultaneous active campaigns without slots or primary-campaign requirements. |
| FR-104 | A quest belongs to at most one campaign or remains independent; attempting to add it to a second campaign is prevented or requires removal. |
| FR-105 | Every campaign quest is required; one-time quests need one completion and recurring/repeatable quests need a positive player-defined target. |
| FR-106 | Only completions occurring after quest addition count; pre-campaign completions do not satisfy the campaign target. |
| FR-107 | Progress weights associated quests equally and reflects partial quest progress proportionally, capping each quest at 100% of target. |
| FR-108 | The campaign completes automatically as soon as all quest requirements are satisfied. |
| FR-109 | A recurring/repeatable quest remains available after campaign fulfillment; later completions award normal quest XP. |
| FR-110 | Campaign completion shows celebration and retains objectives, total quest completions, character XP, attribute XP, and elapsed duration. |
| FR-111 | Campaign completion awards no additional XP; the summary totals XP already awarded by quests. |
| FR-112 | An unfinished campaign can be archived/restored, retaining progress and accumulating no progress while archived. |
| FR-113 | Permanent unfinished-campaign deletion removes the campaign but not XP or historical quest activity. |
| FR-114 | Completed campaign records remain permanent after immediate quest undo ends and cannot be reopened or modified. |
| FR-115 | Active campaign progress and completed campaign summaries/accomplishments are accessible. |

### 3.12 Achievements and collectibles

| ID | Acceptance criteria |
| --- | --- |
| FR-116 | A diverse starter achievement library covers progression, behavior, dedication, exploration, and unique accomplishments. |
| FR-117 | Predefined achievement conditions unlock automatically and require no player claim or custom achievement creation. |
| FR-118 | A locked visible entry shows its name, description, requirements, rarity, progress and locked artwork. Advance it and verify progress updates. A locked secret shows only a generic placeholder. Check that the response and offline cache omit secret details, identifying asset references and progress. |
| FR-119 | Start with one locked visible and one locked secret achievement. Verify 0/2, then 1/2 and 2/2 as they unlock in either order. Each replaces its entry with full details, rarity, badge and unlock date. Retrying adds no duplicate. |
| FR-120 | Every achievement has Common, Uncommon, Rare, Epic, Legendary, Mythic, or Divine rarity. |
| FR-121 | Earning an achievement grants a collectible badge and basic celebration styled for the achievement's rarity. |
| FR-122 | Badges and rarity provide cosmetic recognition only, with no XP, decay, or gameplay advantage. |
| FR-123 | Immediate undo restores the previous count and visible progress or secret placeholder, including in the refreshed cache. After the undo opportunity closes, earned badges and unlock dates persist. |

### 3.13 Character vision and priorities

| ID | Acceptance criteria |
| --- | --- |
| FR-124 | The player can create a personal vision statement and specific development aspirations. |
| FR-125 | Each attribute can independently be Low, Medium, or High priority without a fixed distribution requirement. |
| FR-126 | Updating vision, aspirations, or priorities never resets progression or changes already earned XP. |
| FR-127 | Prior vision statements, aspirations, and priorities are retained and accessible in chronological history. |
| FR-128 | Priorities influence optional template recommendations only and do not restrict quests or alter XP, levels, or decay. |
| FR-129 | Vision and aspirations can be defined or changed after creation without periodic-review prompts or deadlines. |

### 3.14 Status, navigation, and progression views

| ID | Acceptance criteria |
| --- | --- |
| FR-130 | The Status destination opens by default immediately after initial character creation and valid subsequent launches where appropriate. |
| FR-131 | Primary navigation provides Status, Quests, Log, Skills, and Campaigns; Log opens quick activity recording. |
| FR-132 | Overview access includes identity, rank, level, character XP, attributes, quests, campaign progress, warnings/reminders, next-rank progress, and recent accomplishments. |
| FR-133 | Status shows an interactive wheel with all seven named animal constellations and numerical level around the character level. |
| FR-134 | Selecting any constellation opens the matching attribute detail view. |
| FR-135 | Attribute detail includes separate Overview, associated Skills, and History sections. |
| FR-136 | Attribute Overview shows artwork, description, numerical level, permanent rank, next-level XP, next rank, maintenance state, and priority. |
| FR-137 | Associated Skills shows name, level, mastery title, next-level XP progress, and an action to open skill detail. |
| FR-138 | Attribute History shows a level graph with decay decreases and a chronological timeline of XP, level, and rank events. |
| FR-139 | Attribute history graph period can be changed among 7 days, 30 days, 90 days, and all time. |
| FR-140 | Attribute history timeline can be filtered to All, Milestones, XP Earned, or Decay. |
| FR-141 | Profile/detail navigation provides vision, achievement collection, completed campaigns, skill mastery, and historical progression. |

### 3.15 Historical activity and analytics

| ID | Acceptance criteria |
| --- | --- |
| FR-142 | History from journey start retains completions, XP, level, decay, promotion, mastery, achievement, and campaign records. |
| FR-143 | Lifetime reports show quest completion counts, campaign accomplishments, achievement statistics, and current progression statistics. |
| FR-144 | Historical charts show character/attribute/skill levels and quest completion activity. |
| FR-145 | General analytics support week, month, year, and lifetime reporting periods. |
| FR-146 | Activity analytics show participation patterns without streak penalties, judgments, performance scores, or inactivity penalties. |
| FR-147 | Historical entries retain originally awarded XP, actual completion dates, and outcomes despite later settings/rules changing. |

### 3.16 System messages and reminders

| ID | Acceptance criteria |
| --- | --- |
| FR-148 | In-app messages are generated for character/attribute advances, rank advancement, mastery, achievements, and campaign completion. |
| FR-149 | Verify decay, schedule, deadline and reassessment reminders. With reminders enabled, show occasional campaign reminders during a rank and one at the level threshold if still needed. Suppress them when already credited or disabled. Retrying the threshold event must not duplicate the reminder. |
| FR-150 | A persistent message center retains and allows access to generated system messages. |
| FR-151 | Notification category preferences can be changed for supported in-app categories and persist for later events. |
| FR-152 | The app sends no unsolicited motivational messages or proactive quest recommendation notifications. |

### 3.17 Gameplay integrity and offline behavior

| ID | Acceptance criteria |
| --- | --- |
| FR-153 | Every authoritative gameplay change validates player identity, owner permission, quest eligibility, and required inputs before acceptance. |
| FR-154 | A gameplay operation commits every required effect atomically or leaves authoritative state unchanged after failure. |
| FR-155 | Repeated/duplicate submissions cannot add rewards or invalid completions, while valid repeatable completions remain accepted. |
| FR-156 | Authoritative state reconciles elapsed decay and recurring periods before display and before accepting gameplay operations. |
| FR-157 | Offline cached eligible information is readable and explicitly labeled with its last-synchronized time rather than presented as live. |
| FR-158 | Gameplay changes require connectivity; reconnection refreshes authoritative state before new changes are accepted. |
| FR-159 | Reward/rank/mastery/campaign celebrations appear only after authoritative confirmation of the triggering operation. |
| FR-160 | With system reduced motion enabled, gameplay animations are disabled or materially reduced while content remains usable. |

## 4. Explicit exclusion checks

The MVP must not introduce or expose:

- Character classes, customizable/evolving virtual avatars, multiplayer, social features, leaderboards, shared quests, or competition.
- Currency, shops, gameplay resets, or prestige mechanics.
- Streak tracking or streak penalties.
- Quest-failure penalties for missed deadlines or recurring occurrences.
- AI-generated quests, automatic activity detection, wearable integrations, or timer features.
- Push notifications or background scheduling.

## 5. Test types and minimum regression set

For a release candidate, execute:

1. End-to-end account and new-character setup.
2. One-time, recurring, repeatable, simple, duration, quantity, and checklist quest flows.
3. XP formulas and boundary crossings for character, attribute, skill, rank, and mastery.
4. Attribute grace, decay, recovery, and permanent-rank/constellation behavior.
5. Difficulty reassessment after 9, 10, and 11 completions.
6. Campaign add/count/progress/archive/delete/complete scenarios.
7. Visible progress, secret placeholders, unlocks, rarity, collection counts and immediate undo.
8. Offline/online retry, duplicate submission, and atomic failure scenarios.
9. Multiple timezone and calendar-boundary scenarios.
10. Reduced-motion and navigation/accessibility smoke tests.

## 6. Exit criteria

- Every FR-001 through FR-160 has at least one executed test and recorded pass/fail result.
- No P0 functional requirement has an unresolved blocker or unaccepted defect.
- Duplicate reward, atomicity, decay, timezone, undo, and offline tests pass.
- A clarified/open requirement has a separate test plan before it is promoted into MVP scope.
