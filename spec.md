# YOLO Leveling

## Product Overview

YOLO Leveling is a personal development application that applies role-playing game (RPG) mechanics to real-world
activities and goals. The application provides an open-world, self-directed progression system in which the player is the character and determines their own path of development.

Players create and complete quests, develop skills, strengthen attributes, and pursue campaigns based on their personal interests, responsibilities, and aspirations. Real-world accomplishments contribute to character progression through experience points (XP), levels, ranks, and visual rewards.

Unlike traditional productivity and habit-tracking applications, YOLO Leveling emphasizes long-term character development rather than task completion alone.

## Product Objectives

- Encourage intentional personal growth.
- Make real-world accomplishments rewarding.
- Provide measurable indicators of personal progression.
- Support both short-term activities and long-term goals.
- Encourage exploration and development across multiple areas of life.
- Maintain player autonomy over goals and progression.

## Core Design Principles

- **Player autonomy:** Players determine who they want to become and how they pursue that development.
- **Open-world progression:** There is no predetermined storyline, required progression path, or final objective.
- **Positive reinforcement:** Reward accomplishments without penalizing inactivity or incomplete quests.
- **Meaningful progression:** Character development reflects real-world effort and accomplishments.
- **Flexibility:** Support diverse lifestyles, interests, abilities, and personal goals.
- **Sustainability:** Encourage long-term engagement without creating unnecessary pressure or obligation.

## Core Systems

- Character progression
- Attribute progression
- Skill progression
- Quest management
- Recurring quests
- Campaign management
- Experience points and leveling
- Rank advancement
- Activity history

## Visual Direction

The application features a dark, celestial fantasy aesthetic that combines minimalist interface design with ethereal
illustrations, luminous accents, and constellation-based visualizations.

Each of the seven attributes is represented by a unique creature-inspired constellation that visually evolves as the player progresses.

The interface prioritizes clarity, accessibility, and usability while maintaining an immersive RPG-inspired experience.

## Functional Requirements

### Scope and conventions

These requirements specify externally observable behavior for the YOLO Leveling application. They describe **what** the application must do, independent of its implementation.

- **MUST** identifies required behavior within the specified scope.
- **MVP** identifies required P0 behavior under the reconciled MVP Scope v0.21 (including MVP-021) or an approved foundational technical decision. All 160 requirements in this section are in scope for MVP; deferred feature priorities are documented in the MVP backlog.
- Requirement identifiers are stable. References to GM, GD, UX, MVP and TA decisions refer to the source documents listed at the end of this section.
- When documents differ on mechanics, the newer Game Design Document governs. Unresolved decisions are listed separately rather than treated as requirements.

### 1. Account and character management

| ID     | Scope | Requirement                                                                                                                                                                                                                              |
| ------ | ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-001 | MVP   | The system MUST allow a player to register and sign in using a temporary verification code sent to their email address.                                                                                                                  |
| FR-002 | MVP   | The system MUST maintain an authenticated session across application launches until the session ends or becomes invalid.                                                                                                                 |
| FR-003 | MVP   | The system MUST restrict access to private player information and gameplay operations to the authenticated owner.                                                                                                                        |
| FR-004 | MVP   | The system MUST allow a new player to establish one character by entering a character name, optionally providing a profile picture, learning about the seven core attributes and selecting a priority for each attribute.                |
| FR-005 | MVP   | The system MUST initialize a new character at character level 1, with zero character XP, the rank Awakened, and all seven core attributes at level 1 with zero attribute XP.                                                             |
| FR-006 | MVP   | The system MUST allow the player to view their character profile, including name, optional profile picture, rank, level, XP, attributes, skills, vision and accomplishments.                                                             |
| FR-007 | MVP   | The system MUST make all core gameplay mechanics accessible from level 1, subject to their individual earned rewards or eligibility conditions.                                                                                          |
| FR-008 | MVP   | The system MUST provide an optional, skippable introductory journey with progress tracking and contextual guidance covering quests, XP, character vision, skills, mastery and campaigns.                                                 |
| FR-009 | MVP   | The system MUST award the introductory achievement upon completion of the introductory journey. Tutorial and configuration activities MUST NOT award XP; real-world quest completions performed during the journey MUST award normal XP. |
| FR-010 | MVP   | The system MUST maintain one continuous character rather than require a new character, class selection, prestige reset or gameplay restart when the player's goals change.                                                               |
| FR-011 | MVP   | The system MUST provide the player with a self-service machine-readable export of their data.                                                                                                                                            |
| FR-012 | MVP   | The system MUST allow the player to request account deletion, require recent authentication and explicit confirmation, and delete associated player records and uploaded media subject to disclosed retention requirements.              |

_Sources: GM-005, GM-070–GM-075, GM-077; GD-046–GD-048; MVP-014–MVP-015; TA-008, TA-024, TA-028._

### 2. Quest creation and discovery

| ID     | Scope | Requirement                                                                                                                                                                                                        |
| ------ | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| FR-013 | MVP   | The system MUST allow the player to create custom quests and configure their completion method, difficulty, applicable attributes and attribute XP weights.                                                        |
| FR-014 | MVP   | The system MUST support one-time, recurring and repeatable quests.                                                                                                                                                 |
| FR-015 | MVP   | The system MUST allow a one-time quest to be completed once.                                                                                                                                                       |
| FR-016 | MVP   | The system MUST allow a repeatable quest to be completed without a predetermined schedule, completion cap, cooldown or diminishing XP reward.                                                                      |
| FR-017 | MVP   | The system MUST allow the player to create a quest from a built-in template and customize its configuration before adding it.                                                                                      |
| FR-018 | MVP   | The system MUST offer a starter quest template library covering all seven attributes, all three quest types and all four completion methods.                                                                       |
| FR-019 | MVP   | The system MUST allow the player to search quest templates by keyword and filter them by applicable attribute and difficulty.                                                                                      |
| FR-020 | MVP   | The system MUST recommend existing quest templates based on the player's attribute priorities without restricting access to other templates or custom quests.                                                      |
| FR-021 | MVP   | The system MUST support the six difficulty tiers defined in the Quest XP table below and provide descriptive guidance for selecting difficulty relative to the player's circumstances and abilities.               |
| FR-022 | MVP   | The system MUST suggest the player's previous difficulty selection for the same quest when available; otherwise, it MUST use a matching template's default when available or allow manual selection.               |
| FR-023 | MVP   | The system MUST allow the player to accept or override a suggested difficulty and retain the selected difficulty for future use.                                                                                   |
| FR-024 | MVP   | The system MUST allow the player to select one or more of the seven attributes and assign proportional weights totaling exactly 100% of the quest's total attribute XP budget.                                     |
| FR-025 | MVP   | The system MUST prepopulate suggested attribute weights from applicable prior selections or predefined templates when available and allow the player to override them. Otherwise, it MUST allow manual allocation. |
| FR-026 | MVP   | The system MUST reject quest configurations whose attribute weights do not total 100%.                                                                                                                             |
| FR-027 | MVP   | The system MUST allow the player to assign an optional quest deadline. A missed deadline MUST mark the quest overdue without causing failure, reducing its reward or preventing later completion.                  |

_Sources: GM-007–GM-013, GM-033–GM-039; GD-001–GD-006, GD-044; MVP-002, MVP-005–MVP-006, MVP-012._

### 3. Recurrence and scheduling

| ID     | Scope | Requirement                                                                                                                                                                                                                                |
| ------ | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| FR-028 | MVP   | The system MUST support daily, weekly and monthly recurring quests, including calendar-based schedules and flexible completion targets within a scheduling period.                                                                         |
| FR-029 | MVP   | The system MUST make each scheduled recurring occurrence available according to its schedule.                                                                                                                                              |
| FR-030 | MVP   | The system MUST allow a flexible-frequency quest to be completed more times than its target within the period; each completion MUST earn normal rewards.                                                                                   |
| FR-031 | MVP   | The system MUST reset flexible-frequency completion counts for each new scheduling period without carrying excess completions forward or removing earned progression.                                                                      |
| FR-032 | MVP   | The system MUST align daily periods with local calendar days, weekly periods with Monday–Sunday by default, and monthly periods with calendar months.                                                                                      |
| FR-033 | MVP   | When a flexible-frequency quest starts within an incomplete scheduling period, the system MUST allow optional completions and normal XP rewards during that period and MUST begin requiring its configured target in the next full period. |
| FR-034 | MVP   | The system MUST expire missed recurring occurrences by default at the end of their scheduling period without deducting earned XP or imposing an additional penalty.                                                                        |
| FR-035 | MVP   | The system MUST determine quest availability, deadlines and calendar periods using the player's current device time zone, preserving already earned XP and historical completion dates.                                                    |

_Sources: GM-033, GM-038–GM-039; GD-011–GD-016, GD-020; MVP-002. Advanced recurrence, overdue retention, custom week starts and recurrence endpoints are deferred._

### 4. Quest progress, logging and completion

| ID     | Scope | Requirement                                                                                                                                                                                                                                                                                                                                 |
| ------ | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-036 | MVP   | The system MUST allow the player to manually mark a simple-completion quest as complete.                                                                                                                                                                                                                                                    |
| FR-037 | MVP   | The system MUST allow the player to record duration progress against a configured duration target.                                                                                                                                                                                                                                          |
| FR-038 | MVP   | The system MUST allow the player to record quantity progress against a configured quantity target.                                                                                                                                                                                                                                          |
| FR-039 | MVP   | The system MUST allow the player to mark individual checklist items complete and track progress toward all required items.                                                                                                                                                                                                                  |
| FR-040 | MVP   | The system MUST preserve partial quest progress and withhold XP until the configured completion requirements are fully satisfied. Partial progress MUST NOT reset attribute inactivity timers.                                                                                                                                              |
| FR-041 | MVP   | On successful completion, the system MUST award the configured character XP and attribute XP, award applicable skill XP, update all affected progression and campaign state, evaluate applicable achievements and record the completion in the player's history.                                                                            |
| FR-042 | MVP   | The system MUST ensure that a completion awards rewards exactly once, even if the same action is submitted more than once or retried after a communication failure.                                                                                                                                                                         |
| FR-043 | MVP   | The system MUST preserve previously awarded XP and completion outcomes when a quest's configuration or gameplay balancing rules are subsequently changed.                                                                                                                                                                                   |
| FR-044 | MVP   | Immediately following a successful quest completion, the system MUST provide a Quest Complete screen with the option to undo that completion.                                                                                                                                                                                               |
| FR-045 | MVP   | If the player undoes a completion from its Quest Complete screen, the system MUST reverse all effects attributable to that completion, including XP, level changes, rank and achievement unlocks, campaign progress, maintenance timer resets, completion history and recurrence advancement, and restore the quest's pre-completion state. |
| FR-046 | MVP   | After the player leaves the Quest Complete screen, the system MUST treat that completion and its rewards as permanent and MUST NOT offer reversal or correction via historical records.                                                                                                                                                     |
| FR-047 | MVP   | The system MUST allow the player to access available quests and initiate manual activity logging, progress recording and completion from the game's primary navigation or quick actions.                                                                                                                                                    |

_Sources: GM-035–GM-039, GM-069; UX-002; MVP-003, MVP-017, MVP-021; TA-010–TA-012, TA-019._

### 5. Quest difficulty reassessment

| ID     | Scope | Requirement                                                                                                                                                                           |
| ------ | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-048 | MVP   | The system MUST allow the player to manually reassess and change the difficulty of a quest at any time.                                                                               |
| FR-049 | MVP   | After every ten completions of the same quest since its last reassessment or difficulty change, the system MUST create a pending difficulty reassessment.                             |
| FR-050 | MVP   | The system MUST present a pending reassessment as both a quest-specific indicator and a non-blocking in-app message, allowing normal gameplay to continue.                            |
| FR-051 | MVP   | The system MUST allow the player to retain, increase or decrease difficulty during reassessment and MUST NOT automatically change the difficulty.                                     |
| FR-052 | MVP   | Reviewing a difficulty reassessment MUST clear both associated prompts and reset the quest's reassessment completion counter; a manual difficulty change MUST also reset the counter. |
| FR-053 | MVP   | The system MUST NOT generate duplicate reassessment prompts while an existing reassessment for the same quest remains pending.                                                        |
| FR-054 | MVP   | A difficulty change MUST affect future completions only and MUST NOT alter previously awarded XP or historical records.                                                               |

_Sources: GM-040; GD-007–GD-010; MVP-005._

### 6. Experience points and character leveling

| ID     | Scope | Requirement                                                                                                                                                                                                          |
| ------ | ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-055 | MVP   | Upon full quest completion, the system MUST determine the base XP reward from the selected difficulty tier using the Quest XP table.                                                                                 |
| FR-056 | MVP   | The system MUST award equal amounts of character XP and total attribute XP for each completed quest.                                                                                                                 |
| FR-057 | MVP   | The system MUST distribute the total attribute XP proportionally among the quest's selected attributes according to their configured weights. Selecting additional attributes MUST NOT increase the total XP budget. |
| FR-058 | MVP   | The system MUST maintain cumulative character XP independently of attribute and skill XP.                                                                                                                            |
| FR-059 | MVP   | The system MUST advance the character level whenever accumulated character XP reaches the applicable level threshold using the approved character progression formula.                                               |
| FR-060 | MVP   | The system MUST allow character progression indefinitely without a fixed maximum level or prestige reset.                                                                                                            |
| FR-061 | MVP   | The system MUST display the current character level, earned XP and progress toward the next character level.                                                                                                         |
| FR-062 | MVP   | Once a quest completion becomes permanent, character XP and levels MUST NOT decrease because of inactivity, attribute decay or missed quests.                                                                        |

#### Quest XP

| Difficulty  | Character XP | Total attribute XP |
| ----------- | -----------: | -----------------: |
| Trivial     |           10 |                 10 |
| Easy        |           20 |                 20 |
| Moderate    |           30 |                 30 |
| Hard        |           50 |                 50 |
| Very Hard   |           80 |                 80 |
| Exceptional |          130 |                130 |

For current character level `L >= 1`:

- XP required to advance from level `L` to `L + 1`: `250 + 50 * (L - 1)`.
- Cumulative XP required to reach level `L`: `250 * (L - 1) + 25 * (L - 1) * (L - 2)`.

The character level is the highest level whose cumulative XP threshold has been reached.

_Sources: GM-003–GM-004, GM-007–GM-015, GM-018, GM-020, GM-036, GM-069; MVP-004._

### 7. Attribute progression and maintenance

| ID     | Scope | Requirement                                                                                                                                                                                                                                                                |
| ------ | ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-063 | MVP   | The system MUST provide exactly seven fixed core attributes: Strength, Intelligence, Discipline, Vitality, Creativity, Charisma and Courage.                                                                                                                               |
| FR-064 | MVP   | The system MUST maintain independent XP, numerical level and inactivity status for each attribute.                                                                                                                                                                         |
| FR-065 | MVP   | The system MUST increase an attribute's level when its accumulated XP reaches the applicable threshold using the approved attribute progression formula.                                                                                                                   |
| FR-066 | MVP   | The system MUST allow attributes to progress without a level cap and independently of character level; attribute levels may exceed character level.                                                                                                                        |
| FR-067 | MVP   | The system MUST award attribute XP through relevant completed real-world quests and MUST NOT grant manually allocatable attribute points upon character level advancement.                                                                                                 |
| FR-068 | MVP   | The system MUST calculate each attribute's inactivity grace period from that attribute's own level using the approved grace-period formula.                                                                                                                                |
| FR-069 | MVP   | The system MUST reset an attribute's inactivity timer and stop its active decay only when an individual completed quest awards at least 10 XP to that attribute. Smaller awards MUST still increase the attribute's XP but MUST NOT accumulate toward the reset threshold. |
| FR-070 | MVP   | After an attribute's grace period expires, the system MUST subtract 2.5% of its current next-level XP requirement per applicable day of decay.                                                                                                                             |
| FR-071 | MVP   | The system MUST recalculate an attribute's numerical level when decay reduces its accumulated XP below a previously reached level threshold.                                                                                                                               |
| FR-072 | MVP   | The system MUST NOT reduce attribute XP below zero or an attribute level below level 1.                                                                                                                                                                                    |
| FR-073 | MVP   | The system MUST apply decay only to the affected attribute, without reducing character XP, character rank or skill XP.                                                                                                                                                     |
| FR-074 | MVP   | The system MUST allow lost attribute XP to be regained through standard quest rewards without recovery multipliers or special bonuses.                                                                                                                                     |
| FR-075 | MVP   | The system MUST NOT provide global or individual attribute decay pauses.                                                                                                                                                                                                   |
| FR-076 | MVP   | The system MUST display each attribute's current level, XP progress and maintenance status, including the time remaining before decay where applicable.                                                                                                                    |
| FR-077 | MVP   | The system MUST distinguish attributes approaching decay from attributes currently experiencing decay. The approaching-decay warning MUST begin in the final 20% of the applicable grace period, capped at seven days.                                                     |

For current attribute level `L >= 1`:

- XP required for the next level: `50 + 10 * (L - 1)`.
- Cumulative XP required to reach level `L`: `50 * (L - 1) + 5 * (L - 1) * (L - 2)`.
- Grace period (days): `min(90, 14 + (L - 1))`.
- Daily XP loss after grace period: `0.025 * (50 + 10 * (L - 1))`.

The attribute level is the highest level whose cumulative XP threshold is satisfied by its current XP. Fractional XP handling, decay interval boundaries, processing of level changes during elapsed decay and warning rounding are unresolved.

_Sources: GM-002, GM-004–GM-009, GM-016–GM-032; GD-001–GD-003; UX-007–UX-008; MVP-004._

### 8. Attribute ranks and constellation progression

| ID     | Scope | Requirement                                                                                                                                                                              |
| ------ | ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-078 | MVP   | The system MUST grant each core attribute its own named rank based on the highest numerical attribute level ever reached, using the Attribute Rank table.                                |
| FR-079 | MVP   | The system MUST permanently retain an earned attribute rank and unlocked constellation stage after numerical level loss due to decay.                                                    |
| FR-080 | MVP   | The system MUST unlock the corresponding constellation visual stage and present a special advancement celebration upon the first attainment of a new attribute rank.                     |
| FR-081 | MVP   | The system MUST NOT repeat attribute rank advancement celebrations when previously attained numerical levels are recovered, or award bonus XP or gameplay benefits for rank advancement. |
| FR-082 | MVP   | The system MUST represent each core attribute with its assigned original animal constellation, displaying the artwork corresponding to its highest permanently earned rank.              |
| FR-083 | MVP   | The system MUST display the attribute's current numerical level, earned rank and the next unearned rank threshold, where applicable.                                                     |

#### Attribute ranks

| Rank       | Attribute level |
| ---------- | --------------: |
| Dormant    |               1 |
| Ignited    |               4 |
| Luminous   |              10 |
| Emergent   |              21 |
| Radiant    |              35 |
| Manifested |              63 |
| Boundless  |              98 |

#### Attribute constellations

| Attribute    | Original animal constellation |
| ------------ | ----------------------------- |
| Strength     | Panther                       |
| Intelligence | Raven                         |
| Discipline   | Wolf                          |
| Vitality     | Snake                         |
| Creativity   | Chameleon                     |
| Charisma     | Peacock                       |
| Courage      | Scorpion                      |

_Sources: GD-050–GD-054; UX-005–UX-010; MVP-004, MVP-021._

### 9. Skills and mastery

| ID     | Scope | Requirement                                                                                                                                                                                                                    |
| ------ | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| FR-084 | MVP   | The system MUST allow the player to create a custom skill belonging to exactly one core attribute.                                                                                                                             |
| FR-085 | MVP   | The system MUST initialize each new skill at level 1 with zero skill XP, irrespective of the player's prior real-world experience.                                                                                             |
| FR-086 | MVP   | The system MUST allow a quest to develop at most one selected skill per applicable core attribute, permitting selected skills from multiple different attributes on the same quest.                                            |
| FR-087 | MVP   | Upon quest completion, the system MUST award each selected skill the full XP allocated to its parent attribute, without deducting from attribute XP or increasing character XP.                                                |
| FR-088 | MVP   | The system MUST maintain independent skill XP and levels and advance skill levels using the approved skill progression formula.                                                                                                |
| FR-089 | MVP   | The system MUST allow unlimited skill leveling and MUST NOT decay skill XP or skill levels due to inactivity, including when the parent attribute decays.                                                                      |
| FR-090 | MVP   | The system MUST grant a named skill mastery title at each threshold defined in the Skill Mastery table and retain earned mastery permanently.                                                                                  |
| FR-091 | MVP   | The system MUST display each skill's current level, mastery title, XP progress and next mastery threshold, where applicable.                                                                                                   |
| FR-092 | MVP   | The system MUST present a mastery advancement celebration on reaching a new mastery tier and unlock applicable predefined skill mastery achievements. Mastery advancement MUST NOT award bonus XP or change progression rates. |

For current skill level `L >= 1`:

- XP required for the next level: `25 + 5 * (L - 1)`.
- Cumulative XP required to reach level `L`: `25 * (L - 1) + 2.5 * (L - 1) * (L - 2)`.

#### Skill mastery

| Mastery title | Skill level |
| ------------- | ----------: |
| Novice        |           1 |
| Student       |           7 |
| Apprentice    |          14 |
| Expert        |          28 |
| Master        |          42 |
| Grandmaster   |          84 |
| Virtuoso      |         144 |

_Sources: GM-006, GM-041–GM-048; GD-030–GD-031, GD-040; MVP-007, MVP-021. The current title sequence is reconciled in MVP v0.21._

### 10. Character ranks and promotions

| ID     | Scope | Requirement                                                                                                                                                                               |
| ------ | ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-093 | MVP   | The system MUST support the ten named character ranks specified in the Character Rank table, starting with Awakened.                                                                      |
| FR-094 | MVP   | The system MUST unlock eligibility for the next rank's promotion quest when the character reaches its specified level threshold, without automatically awarding that rank.                |
| FR-095 | MVP   | The system MUST allow the player to customize a suggested promotion quest or create their own rank-appropriate promotion quest.                                                           |
| FR-096 | MVP   | The system MUST provide varied promotion challenge structures appropriate to earlier, intermediate and advanced ranks.                                                                    |
| FR-097 | MVP   | The system MUST grant the next character rank upon successful completion of its required promotion quest and present a promotion celebration.                                             |
| FR-098 | MVP   | The system MUST allow ordinary quests and character leveling to continue while a promotion quest is pending. No separate attribute-level requirement applies.                             |
| FR-099 | MVP   | The system MUST permanently retain earned character ranks after the applicable quest undo opportunity ends, regardless of inactivity, attribute decay or missed quests.                   |
| FR-100 | MVP   | The system MUST display current character rank, the next rank threshold where applicable and promotion eligibility. Achieving Eternal MUST NOT end gameplay or cap character progression. |

#### Character ranks

| Rank         | Character level threshold |
| ------------ | ------------------------: |
| Awakened     |          1 (initial rank) |
| Seeker       |                         4 |
| Pathfinder   |                        10 |
| Adept        |                        18 |
| Vanguard     |                        28 |
| Paragon      |                        40 |
| Ascendant    |                        60 |
| Sovereign    |                        84 |
| Transcendent |                       112 |
| Eternal      |                       144 |

_Sources: GM-049–GM-052, GM-069; GD-025–GD-029; MVP-008._

### 11. Campaigns

| ID     | Scope | Requirement                                                                                                                                                                                                             |
| ------ | ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-101 | MVP   | The system MUST allow the player to create a campaign from scratch or customize a built-in campaign template.                                                                                                           |
| FR-102 | MVP   | The system MUST allow the player to group quests into a campaign to pursue a larger objective, without enforcing quest ordering or prerequisites.                                                                       |
| FR-103 | MVP   | The system MUST allow an unlimited number of simultaneous active campaigns without campaign slots, unlock requirements or a mandatory primary campaign.                                                                 |
| FR-104 | MVP   | The system MUST allow a quest to belong to at most one campaign at a time or to exist independently.                                                                                                                    |
| FR-105 | MVP   | The system MUST treat all associated campaign quests as required objectives. One-time quests require one completion; recurring and repeatable quests require a player-defined positive number of completions.           |
| FR-106 | MVP   | The system MUST count only eligible quest completions occurring after the quest is added to the campaign. Historical completions MUST NOT count toward the new requirement.                                             |
| FR-107 | MVP   | The system MUST calculate campaign progress by weighting associated quests equally, reflecting partial progress proportionally and capping each quest's contribution at its required completion target.                 |
| FR-108 | MVP   | The system MUST automatically complete a campaign once all associated quest requirements are satisfied.                                                                                                                 |
| FR-109 | MVP   | The system MUST allow recurring and repeatable quests to remain available after fulfillment of their campaign requirements, with each subsequent completion awarding its normal quest XP.                               |
| FR-110 | MVP   | The system MUST present a campaign completion celebration and retain an accomplishment summary containing completed objectives, total quest completions, character XP earned, attribute XP earned and elapsed duration. |
| FR-111 | MVP   | The system MUST NOT award additional XP for campaign completion; the summary MUST represent XP already awarded through individual quests.                                                                               |
| FR-112 | MVP   | The system MUST allow unfinished campaigns to be archived and later restored. Archived campaigns MUST preserve their progress but MUST NOT accumulate additional campaign progress while archived.                      |
| FR-113 | MVP   | The system MUST allow unfinished campaigns to be permanently deleted without removing previously awarded XP or associated historical activity records.                                                                  |
| FR-114 | MVP   | The system MUST preserve completed campaigns as permanent historical records after the quest undo opportunity ends and MUST NOT allow their reopening or modification.                                                  |
| FR-115 | MVP   | The system MUST allow the player to view active campaign progress and access completed campaign accomplishments and summaries.                                                                                          |

_Sources: GM-053–GM-056, GM-064–GM-069; GD-037–GD-039; MVP-009._

### 12. Achievements and collectibles

| ID     | Scope | Requirement                                                                                                                                                                             |
| ------ | ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-116 | MVP   | The system MUST provide a diverse built-in starter achievement library spanning progression milestones, behavioral accomplishments, dedication, exploration and unique accomplishments. |
| FR-117 | MVP   | The system MUST automatically unlock an achievement when its predefined conditions are satisfied without requiring manual claiming or player-created achievement definitions.           |
| FR-118 | MVP   | The system MUST hide undiscovered achievements, including their names, requirements, icons, rarity and individual progress.                                                             |
| FR-119 | MVP   | The system MUST display the unlocked achievement collection and the number of achievements unlocked relative to the total available, without locked placeholders.                       |
| FR-120 | MVP   | The system MUST assign each achievement one of seven predefined rarity tiers: Common, Uncommon, Rare, Epic, Legendary, Mythic or Divine.                                                |
| FR-121 | MVP   | The system MUST award a collectible badge and present a basic unlock celebration when an achievement is earned, styling badges according to rarity.                                     |
| FR-122 | MVP   | The system MUST treat achievement badges and rarity as cosmetic recognition without XP bonuses, decay modifiers or other gameplay advantages.                                           |
| FR-123 | MVP   | The system MUST permanently retain unlocked achievements after the applicable immediate quest undo opportunity ends.                                                                    |

_Sources: GM-057–GM-059, GM-069, GM-072; GD-032–GD-036, GD-040; MVP-010, MVP-014._

### 13. Character vision and priorities

| ID     | Scope | Requirement                                                                                                                                                                                   |
| ------ | ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-124 | MVP   | The system MUST allow the player to define a personal vision statement and specific development aspirations.                                                                                  |
| FR-125 | MVP   | The system MUST allow the player to set an independent Low, Medium or High development priority for each of the seven attributes without requiring a fixed distribution.                      |
| FR-126 | MVP   | The system MUST allow the player to freely update vision, aspirations and attribute priorities without resetting character progression or altering previously earned XP.                      |
| FR-127 | MVP   | The system MUST preserve prior versions of the character vision and allow the player to access previous statements, aspirations and priorities in chronological history.                      |
| FR-128 | MVP   | The system MUST use priorities to guide optional quest template recommendations and MUST NOT use them to restrict gameplay, modify XP, alter leveling requirements or modify attribute decay. |
| FR-129 | MVP   | The system MUST allow the player to define their character vision and aspirations after initial character creation without requiring periodic vision reviews.                                 |

_Sources: GM-062–GM-063, GM-070, GM-077; GD-041–GD-044, GD-046; MVP-011, MVP-012, MVP-014._

### 14. Status, navigation and progression views

| ID     | Scope | Requirement                                                                                                                                                                                                                                                         |
| ------ | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-130 | MVP   | Following initial character creation, the system MUST use Status as the default launch destination.                                                                                                                                                                 |
| FR-131 | MVP   | The system MUST provide primary destinations for Status, Quests, Log, Skills and Campaigns, with Log serving as a quick activity-recording action.                                                                                                                  |
| FR-132 | MVP   | The system MUST provide access to an overview of character identity, rank, level, character XP, attribute progression, current and available quests, active campaign progress, actionable warnings and reminders, promotion eligibility and recent accomplishments. |
| FR-133 | MVP   | The Status screen MUST present an interactive celestial wheel containing all seven animal constellations around the central character level, displaying each attribute's name and numerical level.                                                                  |
| FR-134 | MVP   | Selecting a constellation MUST open the corresponding attribute detail view.                                                                                                                                                                                        |
| FR-135 | MVP   | The attribute detail view MUST provide separate overview, associated skills and progression history sections.                                                                                                                                                       |
| FR-136 | MVP   | The attribute overview MUST display artwork, attribute description, current numerical level, permanent rank, next-level XP progress, next rank threshold where applicable, maintenance status and development priority.                                             |
| FR-137 | MVP   | The attribute's associated skills view MUST display each skill's name, level, mastery title and next-level XP progress, and allow the player to open its detail view.                                                                                               |
| FR-138 | MVP   | The attribute History view MUST display a graph of historical numerical levels, including decreases from decay, and a chronological timeline of XP changes, level changes and rank unlocks.                                                                         |
| FR-139 | MVP   | The system MUST allow the player to change the attribute history graph period among 7 days, 30 days, 90 days and all time.                                                                                                                                          |
| FR-140 | MVP   | The system MUST allow the player to filter the attribute history timeline by All, Milestones, XP Earned and Decay.                                                                                                                                                  |
| FR-141 | MVP   | The system MUST make the player's character vision, achievement collection, completed campaigns, skill mastery and historical progression accessible from their character profile or its associated detail views.                                                   |

_Sources: GM-073; GD-048, GD-050–GD-054; UX-001–UX-015; MVP-013, MVP-015, MVP-017, MVP-021. The latest constellation-first hierarchy and drill-downs govern presentation; the older dashboard scope establishes capabilities, not a requirement to place every item on a single screen._

### 15. Historical activity and analytics

| ID     | Scope | Requirement                                                                                                                                                                                                                                           |
| ------ | ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-142 | MVP   | The system MUST retain historical gameplay records from the beginning of the player's journey, including quest completions, XP awards, level changes, relevant decay, promotion and mastery events, achievement unlocks and campaign accomplishments. |
| FR-143 | MVP   | The system MUST allow the player to view lifetime quest completion counts, campaign accomplishment statistics, achievement collection statistics and current progression statistics.                                                                  |
| FR-144 | MVP   | The system MUST display historical charts of character, attribute and skill levels and quest completion activity.                                                                                                                                     |
| FR-145 | MVP   | The system MUST support basic reporting periods of week, month, year and lifetime for general progression analytics.                                                                                                                                  |
| FR-146 | MVP   | The system MUST track activity patterns and participation without streak penalties, judgmental performance scores or additional inactivity penalties.                                                                                                 |
| FR-147 | MVP   | The system MUST preserve the originally awarded XP, actual completion dates and recorded outcomes for past activity when later quest settings or gameplay rule values change.                                                                         |

_Sources: GM-060, GM-065, GM-068–GM-069; GD-045; MVP-013, MVP-015; TA-012, TA-019._

### 16. System messages and reminders

| ID     | Scope | Requirement                                                                                                                                                                                 |
| ------ | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-148 | MVP   | The system MUST generate in-app messages for character and attribute level advancement, rank promotion eligibility, skill mastery advancement, achievement unlocks and campaign completion. |
| FR-149 | MVP   | The system MUST generate actionable in-app reminders for approaching attribute decay, scheduled quests, approaching quest deadlines and pending difficulty reassessment.                    |
| FR-150 | MVP   | The system MUST provide a persistent in-app message center where the player can access system messages.                                                                                     |
| FR-151 | MVP   | The system MUST allow the player to configure in-app notification category preferences.                                                                                                     |
| FR-152 | MVP   | The system MUST NOT send unsolicited motivational messages or proactive quest recommendation notifications.                                                                                 |

_Sources: GM-076; GD-049; MVP-016. Push notifications and background scheduling are deferred._

### 17. Gameplay integrity and offline behavior

| ID     | Scope | Requirement                                                                                                                                                                 |
| ------ | ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-153 | MVP   | The system MUST validate the player's identity, permissions, quest eligibility and required inputs before accepting any authoritative gameplay change.                      |
| FR-154 | MVP   | The system MUST apply all required effects of a gameplay operation together or leave authoritative state unchanged when that operation fails.                               |
| FR-155 | MVP   | The system MUST prevent duplicate reward processing and invalid repeated completions, while allowing legitimately repeatable completions.                                   |
| FR-156 | MVP   | The system MUST reconcile elapsed inactivity decay and recurring quest periods before displaying authoritative current progression or accepting gameplay operations.        |
| FR-157 | MVP   | The system MUST permit offline read-only viewing of previously synchronized, eligible cached gameplay information and identify it as last synchronized rather than current. |
| FR-158 | MVP   | The system MUST require connectivity for authoritative gameplay changes and refresh authoritative information on reconnection.                                              |
| FR-159 | MVP   | The system MUST present gameplay reward and advancement celebrations only after the corresponding gameplay operation is confirmed.                                          |
| FR-160 | MVP   | The system MUST respect the player's system reduced-motion preference when presenting gameplay animations.                                                                  |

_Sources: TA-009–TA-014, TA-017, TA-021, TA-024, TA-029._

### 18. Explicit gameplay exclusions

The system is a single-player personal development RPG. The confirmed design excludes character classes, customizable or evolving virtual avatars, multiplayer, friends, leaderboards, competitive or shared quests, currency, reward shops, gameplay resets, streaks and quest-failure penalties for missed deadlines or recurring occurrences. Attribute inactivity decay is the explicitly approved exception to otherwise permanent progression. AI-generated quests, automatic activity detection, wearable integrations and timers are not MVP requirements.

_Sources: GM-020, GM-037–GM-038, GM-060–GM-061, GM-073–GM-075, GM-077; MVP-002–MVP-003, MVP-012, MVP-018–MVP-019._

### 19. Open requirements and detailed decisions

The following items require clarification before their detailed requirements or acceptance criteria can be finalized:

- **Quest lifecycle:** Exact editable fields, validation rules, pause/archive/delete behavior, manual logging workflow, whether unscheduled activity can be logged independently, and how partly completed quests are handled when their configuration changes.
- **Quest completion:** Units, duration/quantity input rules, checklist behavior, completion confirmation, undo interruption handling and precise recurrence advancement/undo behavior.
- **Recurrence:** Supported simple calendar patterns, exact period boundaries and device time-zone transitions; advanced schedules, custom week starts, overdue retention and recurrence endpoints remain deferred.
- **XP:** Fractional XP precision and rounding, including how to preserve the attribute XP budget after allocation.
- **Attribute maintenance:** Exact initial timer timestamp, daily decay processing boundaries, changes in grace periods when levels change, processing multiple elapsed days, and fractional warning timing.
- **Promotions:** Specific challenge templates, early/intermediate/advanced rank boundaries, challenge validation and the behavior when multiple promotion thresholds are reached before earlier promotion quests are completed.
- **Skills:** Skill detail and management workflows, including edit/delete behavior, parent attribute changes and historical effects.
- **Campaigns:** Empty campaigns, adding/removing/moving quests, editing active campaigns, treatment of associated quests during archive/restore/delete, and detailed partial-progress and accomplishment-summary calculations.
- **Content:** Exact template library contents, achievement names, rarity assignments and unlock conditions, mastery badge thresholds, introductory chapter content and constellation artwork for each rank.
- **Vision:** Default priority values, version-saving conditions and recommendation ordering.
- **Analytics and navigation:** Metric definitions, default filters and periods, current screen-level requirements not yet recorded in the design document, and final detail view organization.
- **Notifications:** Exact warning and reminder timing, message wording, category defaults and preference behavior.
- **Accounts:** Verification code expiration, account recovery, export format, deletion workflow and retention policies.

Approved deferred features belong in the separate MVP backlog and future specifications rather than being silently promoted to mandatory launch requirements.

### Source documents

- YOLO_Leveling_Game_Design_Document_v0.146.md — December 21, 2026 (confirmed mechanics and newer UX decisions).
- YOLO_Leveling_MVP_Scope_v0.21.md — December 25, 2026 (reconciled P0 scope, deferred backlog and implementation increments).
- YOLO_Leveling_Technical_Architecture_v0.30.md — approved user-visible authentication, privacy, offline and gameplay integrity behavior.

**Reconciliation notes:** MVP v0.21 adopts the GDD v0.146 skill mastery titles (Student at level 7 and Apprentice at level 14) and confirms P0 scope for attribute ranks, corresponding constellation stages and basic celebrations, immediate quest-completion undo, constellation-first Status, attribute detail tabs and essential attribute history graph and timeline with approved periods and filters. Elaborate attribute rank and constellation animations remain P2. GDD confirms permanent character XP and permanent earned character ranks, permanent skills and mastery, and permanent attribute ranks/constellation stages, while numerical attribute XP and levels are subject to decay. Permanence applies after an available immediate quest undo has ended. No new game mechanics or balancing values are introduced. Requirement IDs FR-001 through FR-160 remain stable.
