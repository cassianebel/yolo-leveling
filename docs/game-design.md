# YOLO Leveling

## Game Design Document / Mechanics Decision Log

**Date:** December 21, 2026  
**Rank rules amended January 1, 2027**

**Achievement visibility amended January 2, 2027**

**Status:** Living document

**Purpose:** Record confirmed game mechanics and distinguish them from decisions still to be made.

## Confirmed decisions

### GM-001 | Player objective

Open-world progression with character development. The player determines what kind of person they want to become, and the game rewards their progress toward that vision.

### GM-002 | Core attributes

- Strength
- Intelligence
- Discipline
- Vitality
- Creativity
- Charisma
- Courage

### GM-003 | Player growth

Hybrid progression, with overall character XP and independent attribute XP. This creates multiple opportunities for progression and rewarding level-up moments.

### GM-004 | Attribute point allocation

Attribute growth is earned exclusively through relevant real-life accomplishments. Activities award attribute XP; character level-ups do not grant manually allocatable attribute points. Overall character XP and independent attribute XP remain separate progression tracks (GM-003).

### GM-005 | Starting attribute values

All seven core attributes start at level 1 for every player, regardless of existing real-life abilities. Attribute progression reflects development since the player began playing, rather than an assessment of their prior abilities.

### GM-006 | Attribute customization

The seven core attributes are fixed and universal. Players can create customizable specialized skills beneath the core attributes. Skills and their progression rules will be defined separately.

### GM-007 | Attribute XP distribution

Each quest has a fixed attribute XP budget that is distributed proportionally across the relevant core attributes using weights. Adding more attributes does not increase the total attribute XP awarded. Character XP remains a separate progression track. The method for determining attribute weights is defined in GM-009. The relationship between character XP and the attribute XP budget is defined in GM-008.

### GM-008 | Character XP and attribute XP relationship

Each quest awards equal amounts of character XP and total attribute XP. The total attribute XP is distributed proportionally across relevant attributes according to GM-007; each attribute does not receive the full character XP amount. Character and attribute progression remain separate, and their level thresholds will be defined later.

### GM-009 | Determining attribute weights

The system suggests the relevant core attributes and their proportional XP weights when a quest is created. The player can adjust the suggested attributes and weights before accepting the quest. Final weights must total 100% of the quest’s attribute XP budget (GM-007). The incremental recommendation approach is defined in GD-004.

### GM-010 | Calculating quest XP rewards

The initial release uses difficulty-based XP rewards. Each quest is assigned a difficulty tier with a corresponding base XP reward. The same reward amount is awarded as character XP and total attribute XP (GM-008), with attribute XP distributed according to GM-007 and GM-009.

Additional XP bonuses may be introduced in a later release. Bonus mechanics are deferred, not approved for implementation. The difficulty tiers are defined in GM-011, and the method for assigning difficulty is defined in GM-012. Their base XP values are defined in GM-013.

### GM-011 | Quest difficulty tiers

The game uses six quest difficulty tiers, ordered from lowest to highest difficulty:

1. Trivial
2. Easy
3. Moderate
4. Hard
5. Very Hard
6. Exceptional

Quest difficulty tiers are identified by their names only, without letter ranks. Base XP values are defined in GM-013; difficulty criteria will be defined separately. The method for assigning difficulty is defined in GM-012.

### GM-012 | Determining quest difficulty

The system suggests a quest difficulty when a relevant recommendation is available. The player may accept or adjust the suggested tier based on their personal abilities, circumstances and perceived challenge. The player always has final control over the selected difficulty, which determines the base XP reward (GM-010).

**Initial release:**

- Provide predefined quest templates with suggested difficulty ratings.
- Remember the player's previously selected difficulty for the same or recurring quest.
- Prefer the player's previous rating when available; otherwise, use a matching template's default rating.
- When neither is available, allow the player to select a difficulty manually.
- Allow the player to accept or change any suggestion, and remember their final selection for future use.

**Future releases:** AI-generated difficulty suggestions and personalized recommendations based on similar past activities may be introduced. These capabilities are deferred; the initial release does not depend on AI.

Descriptive guidance for the six difficulty tiers will be defined separately to support consistent, personally meaningful ratings.

The current model replaces the earlier player-only approach with suggestions that players can adjust.

### GM-013 | XP rewards per difficulty tier

Base quest XP follows a scaled Fibonacci sequence, starting at 10 XP and using the consecutive increasing terms 1, 2, 3, 5, 8, and 13 multiplied by 10.

| Difficulty | Character XP | Total attribute XP |
| --- | ---: | ---: |
| Trivial | 10 | 10 |
| Easy | 20 | 20 |
| Moderate | 30 | 30 |
| Hard | 50 | 50 |
| Very Hard | 80 | 80 |
| Exceptional | 130 | 130 |

Character XP and total attribute XP are equal (GM-008). Attribute XP is distributed proportionally across the relevant attributes (GM-007, GM-009). These are the initial reward values; balancing adjustments may be considered after playtesting. Level-up thresholds are not established by this decision.

### GM-014 | Character leveling curve

Character progression uses a linear per-level XP requirement: each successive level-up requires a fixed additional amount of character XP compared with the preceding level-up. Cumulative XP required to reach a level therefore grows quadratically.

The initial level-up requirement and fixed increment are defined in GM-015. Attribute leveling curves are a separate decision. This decision does not change the Fibonacci-based quest rewards (GM-013).

### GM-015 | Character level-up XP requirements

The balanced progression model is selected. The initial character level-up from level 1 to level 2 requires 250 XP. Each subsequent level-up requires 50 XP more than the previous level-up, consistent with the linear curve in GM-014.

For current character level `L` (starting at level 1):

- XP required to advance to the next level: `250 + 50 * (L - 1)`.
- Cumulative character XP required to reach level `L`: `250 * (L - 1) + 25 * (L - 1) * (L - 2)`.

| Level reached | Cumulative character XP |
| --- | ---: |
| 2 | 250 |
| 5 | 1,300 |
| 10 | 4,050 |
| 25 | 19,800 |
| 50 | 71,050 |
| 100 | 267,300 |

These are initial balancing values and may be reviewed after playtesting. Attribute progression uses an independent linear curve (GM-016); its exact XP requirements are defined in GM-017.

### GM-016 | Attribute leveling curve

Each of the seven core attributes progresses independently using a linear per-level XP requirement, with lower XP requirements than character progression (GM-014, GM-015). Each successive attribute level-up requires a fixed additional amount of that attribute’s XP compared with the preceding level-up. Attribute XP is earned through relevant real-life accomplishments and distributed according to GM-007 through GM-009.

The attribute base XP and fixed increment are defined in GM-017. Attribute level caps and their relationship to character level are defined in GM-019.

### GM-017 | Attribute level-up XP requirements

The balanced attribute progression model is selected. Each core attribute starts at level 1 (GM-005) and requires 50 attribute XP for its first level-up. Each successive level-up requires 10 additional attribute XP, consistent with GM-016.

For current attribute level `L`:

- XP required to advance to the next level: `50 + 10 * (L - 1)`.
- Cumulative attribute XP required to reach level `L`: `50 * (L - 1) + 5 * (L - 1) * (L - 2)`.

| Level reached | Cumulative XP for one attribute |
| --- | ---: |
| 2 | 50 |
| 5 | 260 |
| 10 | 810 |
| 25 | 3,960 |
| 50 | 14,210 |
| 100 | 53,460 |

At equivalent levels, attribute XP requirements are 20% of the character XP requirements (GM-015). Each attribute progresses using its own accumulated XP, subject to the inactivity decay rules in GM-020; the total quest attribute XP budget is still distributed under GM-007 through GM-009. These are initial balancing values subject to playtesting. Character level caps are defined in GM-018; attribute level caps are defined in GM-019.

### GM-018 | Maximum character level

Character progression has no fixed maximum level. Players can continue earning character XP and advancing indefinitely using the linear per-level requirements defined in GM-014 and GM-015. There is no level-cap-triggered prestige reset. Milestone recognition and other rewards may be considered separately. Attribute level caps and their relationship to character level are defined in GM-019.

### GM-019 | Attribute level caps

Each of the seven core attributes has unlimited independent progression. There is no fixed maximum attribute level, and an attribute may exceed the overall character level without restriction. Attribute progression continues according to the XP requirements in GM-016 and GM-017, independently of character progression (GM-018). This supports lifelong development and player-driven specialization without withholding attribute XP or delaying level-ups because of a level cap.

### GM-020 | XP loss and attribute decay

Overall character XP and character levels remain permanent. Core attributes are subject to inactivity-based decay: when a player has not developed an attribute for an extended period, that attribute may lose XP or levels. Decay is specific to the inactive attribute rather than a reduction in overall character progression. This does not impose a maximum attribute level or change the independent leveling curve (GM-016, GM-017, GM-019).

The grace period is level-dependent (GM-021). Its exact thresholds, decay calculation, frequency, minimum level, recovery rules, and any protections for planned breaks, illness, or other circumstances remain undecided. Quest-failure penalties have not been approved by this decision.

### GM-021 | Attribute decay grace period

Each core attribute has a level-dependent inactivity grace period before decay can begin. Higher attribute levels provide longer grace periods, rewarding sustained investment in an attribute. The grace period depends on the individual attribute’s level, not the overall character level. Overall character XP and levels remain permanent (GM-020).

The growth formula is defined in GM-022, and the base grace period and growth increment are defined in GM-023. The maximum grace period is defined in GM-024. Qualifying activity, decay amounts, and pause protections will be defined separately.

### GM-022 | Grace period growth formula

Attribute inactivity grace periods grow linearly with attribute level. Each successive attribute level adds a fixed amount of time to the grace period, consistent with GM-021.

For attribute level `L`, the uncapped grace period in days is `baseDays + daysPerLevel * (L - 1)`.

The base duration and fixed increment are defined in GM-023. The maximum grace period is defined in GM-024. Decay rates and pause protection is not provided (GM-032) (GM-020).

### GM-023 | Grace period duration and increment

The balanced grace-period model is selected. Each core attribute has a base inactivity grace period of 14 days at level 1, increasing by one day per additional attribute level (GM-021, GM-022).

For attribute level `L`, the uncapped grace period in days is `14 + (L - 1)`.

| Attribute level | Uncapped grace period |
| --- | ---: |
| 1 | 14 days |
| 5 | 18 days |
| 10 | 23 days |
| 25 | 38 days |
| 50 | 63 days |
| 100 | 113 days |

These are initial balancing values, subject to playtesting. The maximum grace period is defined in GM-024. Qualifying activity, decay rate and frequency, minimum level, recovery, pause protections, and any visual decay indicator are not finalized by this decision.

### GM-024 | Maximum grace period

Each core attribute has a maximum inactivity grace period of 90 days. The linear growth in GM-021 through GM-023 applies until the cap is reached.

For attribute level `L`, the effective grace period in days is `min(90, 14 + (L - 1))`.

| Attribute level | Effective grace period |
| --- | ---: |
| 1 | 14 days |
| 10 | 23 days |
| 25 | 38 days |
| 50 | 63 days |
| 77 | 90 days |
| 100 | 90 days |

The cap is first reached at attribute level 77. Higher levels remain achievable (GM-019) but do not increase inactivity protection beyond 90 days. This is an initial balancing value subject to playtesting. The decay calculation is defined in GM-025. Qualifying activity, decay rate and frequency, minimum level is defined in GM-030; recovery follows GM-031; pause protection is not provided (GM-032).

### GM-025 | Attribute decay calculation

After an attribute's inactivity grace period expires (GM-021 through GM-024), decay is calculated as a percentage of the XP required to advance from the attribute's current level to its next level, rather than a fixed XP amount or a percentage of its accumulated XP. The calculation uses the affected attribute's own level, independently of character progression (GM-017, GM-020).

For current attribute level `L` and decay rate `r` expressed as a decimal fraction:

- Current level-up XP requirement: `50 + 10 * (L - 1)`.
- XP loss per applicable decay interval: `r * (50 + 10 * (L - 1))`.

The rate and interval are defined in GM-026. Rounding, minimum XP/level (GM-030), treatment of level changes during decay, qualifying activity, recovery and pause protections will be defined separately. Overall character XP and levels remain permanent (GM-020).

### GM-026 | Attribute decay rate

The balanced decay model is selected. After the inactivity grace period expires, each affected attribute loses 2.5% of its current next-level XP requirement per day of decay (GM-025). Overall character XP and levels remain permanent (GM-020).

For current attribute level `L`:

- Daily decay rate: `0.025` (2.5%).
- Daily attribute XP loss: `0.025 * (50 + 10 * (L - 1))`.

| Attribute level | Daily XP loss before rounding |
| --- | ---: |
| 1 | 1.25 |
| 10 | 3.5 |
| 20 | 6 |
| 25 | 7.25 |
| 50 | 13.5 |
| 100 | 26 |

At a constant level, 40 days of decay would remove one full next-level XP requirement. Actual level loss depends on starting progress and how level changes are handled. These are initial balancing values subject to playtesting. Fractional XP handling, daily processing details remain undecided; minimum XP/level is defined in GM-030; qualifying activity and grace-period reset behavior are defined in GM-027; the minimum qualifying XP threshold is defined in GM-029; recovery follows GM-031; pause protection is not provided (GM-032).

### GM-027 | Resetting the inactivity grace period

An attribute's inactivity grace period resets only when a single completed quest awards at least the minimum qualifying amount of XP to that specific attribute. XP awarded by multiple quests does not accumulate toward this reset threshold. Quests below the threshold still award their normal character and attribute XP but do not reset the affected attribute's inactivity timer. A qualifying quest restores the full applicable grace period (GM-021 through GM-024) and stops ongoing inactivity decay for that attribute.

The threshold is fixed across levels (GM-028) and set to 10 attribute XP in GM-029.

### GM-028 | Minimum maintenance XP requirement model

The minimum qualifying attribute XP reward per completed quest is a fixed threshold, identical for all seven core attributes and independent of attribute level. The threshold is applied separately to the XP allocated to each attribute, not to total quest XP (GM-027). The exact threshold is defined in GM-029.

### GM-029 | Maintenance XP threshold

A single completed quest must award at least 10 XP to an individual attribute to reset its inactivity grace period and stop ongoing decay for that attribute (GM-027, GM-028). Each attribute is evaluated independently using its allocated XP, not the total quest reward. Smaller rewards still contribute to normal progression but do not accumulate toward maintenance. The threshold is identical at every attribute level and is an initial balancing value subject to playtesting. Fractional XP handling remains undecided.

### GM-030 | Minimum attribute level

Attributes may decay to level 1 with zero accumulated attribute XP. Decay cannot reduce attribute XP below zero or the attribute level below 1. No permanent attribute-level checkpoints or percentage-based retention floors apply. Overall character XP and levels remain permanent (GM-020). Recovery follows standard progression (GM-031); pause protection is not provided (GM-032).

### GM-031 | Attribute recovery

Lost attribute XP is regained through standard quest progression at the normal XP rate. Previously achieved attribute levels do not confer recovery multipliers or bonus XP. The existing character and attribute XP earning relationship remains unchanged (GM-008). Pause protection is not provided (GM-032).

### GM-032 | Inactivity protection

Attribute inactivity timers and decay cannot be paused, either globally or for individual attributes. Players rely on the normal level-dependent grace periods of 14–90 days (GM-021 through GM-024), including during vacations, illness, injury or other life events. Overall character XP and levels remain permanent (GM-020).

### GM-033 | Quest types

The initial release supports three quest types:

- **One-time:** Activities that can be completed once.
- **Recurring:** Activities that become available again according to a schedule.
- **Repeatable:** Activities that can be completed whenever the player chooses, without a predetermined schedule.

Quest chains and dedicated challenge quest mechanics are deferred for possible future development. Quest creation is defined in GM-034 and completion methods in GM-035; reward timing is defined in GM-036; scheduling details remain undecided; repeatable quest rewards are defined in GM-039.

### GM-034 | Quest creation

The MVP supports player-created custom quests and a built-in library of predefined, customizable quest templates. Templates provide starting points for difficulty and attribute allocation recommendations (GM-009, GM-012).

The initial release supports browsing templates by attribute and difficulty and personalized recommendations of existing templates based on attribute priorities (GD-044). Dynamically generated quests and advanced quest recommendation algorithms are outside the approved scope.

### GM-035 | Quest completion methods

Players select one of four manually tracked completion methods when creating a quest:

- **Simple completion:** Manually mark the activity complete.
- **Duration-based:** Track progress toward a specified duration.
- **Quantity-based:** Track progress toward a specified quantity.
- **Checklist-based:** Track completion of a set of checklist items.

Automatic tracking through external integrations is outside the initial scope. Reward timing is defined in GM-036. Timer implementation and detailed completion rules remain undecided.

### GM-036 | Quest reward timing

Character XP and attribute XP are awarded only upon full quest completion, after all configured completion requirements are satisfied (GM-035). Partial progress earns no XP and does not reset attribute inactivity timers (GM-027 through GM-029). Progress tracking remains available without incremental XP rewards.

### GM-037 | Quest deadlines and overdue status

Quests may have optional deadlines. Missing a deadline marks the quest overdue without causing failure or reducing its XP reward. Overdue quests remain available for completion and award full character and attribute XP upon completion (GM-036). Missed recurring quest occurrences are governed separately by GM-038.

### GM-038 | Missed recurring quest occurrences

Players configure whether missed recurring quest occurrences expire at the end of their scheduled period or remain available as overdue quests with their full XP reward. Neither behavior deducts previously earned XP. The default expiration setting is defined in GD-016.

### GM-039 | Repeatable quest limits

Repeatable quests allow unlimited completions, with the full configured XP reward awarded each time all completion requirements are satisfied. No completion limits, cooldown periods or diminishing XP rewards apply. Players self-report accomplishments on an honor system.

### GM-040 | Quest difficulty reassessment

The game periodically suggests reassessing quest difficulty based on completion history. Players may accept or reject suggested changes and may manually adjust difficulty. Difficulty never changes automatically. Changes apply only to future completions; previously earned XP remains unchanged. Reassessment frequency and triggering conditions remain undecided.

### GM-041 | Skill progression

Customizable skills have independent XP and numerical levels. Relevant completed quests can develop skills alongside core attributes and overall character progression (GM-003, GM-006, GM-036). Skill XP allocation is defined in GM-042; leveling formula is defined in GM-045; decay rules are defined in GM-046; mastery milestones are defined in GM-048; their names and thresholds are defined in GD-031.

### GM-042 | Skill XP allocation

A relevant skill inherits XP awarded to its parent attribute upon full quest completion. Skill XP does not deduct from attribute XP or generate additional character XP. For example, a 30 XP quest allocating 80% to Creativity awards 24 Creativity XP and 24 XP to its associated Oil painting skill when it is the only relevant Creativity skill. Skill selection limits are defined in GM-043.

### GM-043 | Skills per quest

A quest may develop at most one selected skill per applicable core attribute. Each selected skill inherits the full XP awarded to its parent attribute (GM-042). A quest may develop multiple skills across different attributes. No additional skill XP weighting is required.

### GM-044 | Skill parent attribute

Each skill belongs to exactly one core attribute, selected by the player when creating the skill. A skill cannot inherit XP from multiple attributes. Quests may still develop multiple attributes and up to one selected skill per applicable attribute (GM-042, GM-043).

### GM-045 | Skill leveling speed

Skills require 50% of the XP required for equivalent attribute levels (GM-017). For current skill level `L`, the XP required to advance to the next level is `25 + 5 * (L - 1)`. Skill decay is defined in GM-046; starting level is defined in GM-047; unlimited levels and mastery milestones are defined in GM-048.

### GM-046 | Skill decay

Skill XP and levels are permanent and do not decay due to inactivity, even when the parent attribute experiences decay. Skills represent accumulated specialized experience rather than current proficiency.

### GM-047 | Skill starting levels

All newly created skills start at level 1 with zero XP, regardless of existing real-world experience. Progression is earned through gameplay.

### GM-048 | Maximum skill levels and mastery milestones

Skills have unlimited levels. Significant progression thresholds unlock mastery recognition without capping further skill growth. Mastery recognition uses multiple named tiers (GD-030). Mastery milestone thresholds and names are defined in GD-031; specific rewards are defined in GD-040.

### GM-049 | Character ranks

Character progression includes named ranks alongside numerical character levels. Letter-based ranks are not used. Named ranks recognize significant progression milestones and follow the personal evolution theme (GD-025). There are ten ranks (GD-026). Rank names are defined in GD-027; thresholds are defined in GD-028. Promotion requirements are defined in GM-050.

### GM-050 | Rank promotion requirements

Awakened is the initial rank. To earn each subsequent rank, reach or exceed its character level threshold (GD-028) and complete one ordinary campaign while holding the current rank. Either condition can be met first, or both can be met by the same quest completion. Grant the next rank automatically as soon as both are met. Ordinary quests and leveling continue while a condition is outstanding. No attribute level or special quest is required.

### GM-051 | Campaign credit toward the next rank

Count a campaign when it finishes, even if the player started it at an earlier rank. Any ordinary campaign qualifies. Once the player has campaign credit, keep it until promotion. Additional completions count toward campaign history but cannot be saved for later ranks. Each promotion starts a fresh requirement. A player above several thresholds advances one rank at a time, with a separate campaign completion for each step. Reaching Eternal requires at least nine completed campaigns.

For example, an Awakened player who finishes a campaign at level 2 becomes a Seeker at level 4. An Awakened player already at level 12 becomes a Seeker on their first campaign completion and needs another campaign completion as a Seeker to reach Pathfinder.

### GM-052 | Rank permanence

Undoing the triggering quest from the Quest Complete screen restores the previous rank and its campaign credit (GM-069). After that opportunity ends, earned character ranks are permanent. Inactivity, attribute decay and missed quests do not cause demotion or dormant rank status.

### GM-053 | Campaign structure

Campaigns group multiple quests toward a larger objective. Campaign quests can be completed in any order, without prerequisites or sequential restrictions. Ordinary quests may also exist independently of campaigns. Active campaign limits are defined in GM-054 and completion criteria in GM-055. Rewards are defined in GM-056. Campaign creation is defined in GD-037.

### GM-054 | Active campaign limits

Players may pursue unlimited active campaigns simultaneously. No campaign slots, unlock requirements or mandatory primary campaign apply.

### GM-055 | Campaign completion requirements

A campaign automatically completes when all associated quests have been completed. Every associated quest is required; there is no required/optional distinction. Recurring and repeatable quest requirements are defined in GM-064. Overall campaign progress uses equal quest weighting (GD-038). Handling empty campaigns remains undecided. Completed campaign permanence and sequels are defined in GM-067.

### GM-056 | Campaign completion rewards

Campaign completion provides a celebration and permanent record of accomplishment, without additional XP. XP is earned through individual quests only. Completion includes a permanent accomplishment summary (GD-039). Specific celebration designs and collectible achievements remain undecided.

### GM-057 | Achievements

The game includes built-in achievements that automatically unlock when predetermined conditions are satisfied. Players cannot create custom achievements. Personalized objectives are supported through quests and campaigns. The diverse achievement library structure is defined in GD-036; individual achievements and unlock conditions remain undecided. Visibility is defined in GM-058 and rewards in GM-059.

### GM-058 | Achievement visibility

Each achievement has a visibility setting independent of its rarity. Visible achievements give players goals to pursue. Secret achievements preserve the surprise of discovery. Both unlock automatically under the same rules. The library can mix them in any proportion (GD-032).

### GM-059 | Achievement rewards

Achievements reward collectible badges only (GD-035). Badges do not affect XP, attribute decay or other progression mechanics. Badge visual designs remain undecided.

### GM-060 | Consistency tracking

The game tracks activity patterns, quest completion rates and participation trends without streaks. Missing a day does not reset a consistency counter or erase previous accomplishments. Existing attribute decay rules remain unchanged; no additional inactivity penalties are introduced. Historical progression analytics are approved under GD-045. Specific metrics, reporting periods and visualizations remain undecided.

### GM-061 | Reward currency

The game does not include an in-game currency or virtual economy. Rewards rely on XP, character progression, ranks, skill mastery, campaign completions, achievements and cosmetic unlocks. No currency earning, spending or reward shop mechanics apply.

### GM-062 | Character vision and development priorities

Players define a hybrid character vision consisting of a free-form personal vision statement, structured priority attributes and specific development aspirations (GD-041). Each attribute has an independent Low, Medium or High priority (GD-042). These priorities guide personalized quest and campaign recommendations without restricting quest selection or attribute development. Players may freely edit all vision components at any time; previous versions are preserved chronologically (GD-043). No periodic review prompts are required. Initial onboarding is governed by GD-046; version-saving details and recommendation algorithms remain undecided. Quest discovery uses existing templates and attribute priorities under GD-044; future personalized campaign recommendations remain governed by GD-037.

### GM-063 | Development priority mechanics

Development priorities influence quest and campaign recommendations only. They do not modify XP rewards, leveling requirements, attribute decay or other progression mechanics. Players remain free to develop any attribute or skill regardless of their priorities.

### GM-064 | Campaign quest completion counts

Campaigns support one-time, recurring and repeatable quests. One-time quests require one completion; recurring and repeatable quests require a player-defined positive number of completions. A campaign automatically completes when all associated quest requirements are satisfied. Recurring and repeatable quests remain available after their campaign requirements are satisfied, and each individual completion earns its normal XP reward. Historical completion eligibility is defined in GM-065.

### GM-065 | Historical quest completions in campaigns

Only new quest completions count toward campaign progress, beginning when the quest is added to the campaign. Historical completions remain in activity history and previously earned XP is retained, but those completions do not count toward the new campaign requirement.

### GM-066 | Exclusive campaign membership

A quest may belong to only one campaign at a time or exist independently. Each completion advances its associated campaign, if eligible, and awards normal XP once. Rules for moving quests between campaigns remain undecided.

### GM-067 | Completed campaign permanence and sequels

Completed campaigns are permanent historical records and cannot be reopened or modified. Players may create optional linked sequel campaigns, each with independent quest requirements, progress and completion records. Campaign series organization and implementation timing remain undecided.

### GM-068 | Unfinished campaign archival and deletion

Players may archive or permanently delete unfinished campaigns. Archiving preserves campaign progress and permits later restoration; archived campaigns do not accumulate progress. Deletion removes the unfinished campaign record. Neither action removes previously earned XP or activity history or imposes additional penalties. Completed campaigns remain permanent under GM-067. Treatment of associated quests during archival, restoration and deletion remains undecided.

### GM-069 | Quest completion permanence

Quest completion may be undone only from the Quest Complete screen immediately following that completion. Once the player leaves that screen, the completion and its associated rewards become permanent and cannot be reversed or corrected through history. Undo reverses the effects attributable to that completion, including awarded character, attribute and skill XP, resulting levels, rank and achievement unlocks, campaign progress, maintenance timer resets, completion history and recurrence advancement, and restores the quest to its pre-completion state. Permanence rules for earned ranks, achievements and completed campaigns apply after this immediate undo opportunity ends.

### GM-070 | Progressive character creation

Players complete a short guided character creation sequence (GD-046): choose a character name and optional profile picture, learn about the seven core attributes, set individual attribute priority levels, and enter gameplay as a Level 1 Awakened. An optional narrative-driven introductory journey (GD-047) introduces quests, XP, character vision, development aspirations, skills, mastery and campaigns through short chapters centered on personal transformation. Specific narrative and objectives remain undecided. Tutorial rewards are defined in GM-072.

### GM-071 | Progressive feature discovery

All core game mechanics are accessible from level 1. The narrative-driven introductory journey (GD-047) and contextual guidance gradually introduce features without gating access or requiring tutorial completion. Ranks, achievements and cosmetic rewards retain their earned unlock requirements. Specific discovery triggers and guidance designs remain undecided.

### GM-072 | Introductory quest rewards

Completing the introductory journey unlocks a secret introductory achievement in the form of a collectible badge (GD-035). App configuration and tutorial-only activities do not award XP. Real-world activities completed during the introduction earn their normal XP. The achievement name, specific unlock requirements and badge design remain undecided.

### GM-073 | Character representation

The player is represented by a character profile rather than a customizable or evolving virtual avatar. The profile includes a picture, character name, rank, level, XP progress, attribute statistics, character vision, development priorities and earned achievement badges. The hybrid RPG profile (GD-048) combines character statistics, character vision and character legacy, including campaign accomplishments, quest statistics and skill mastery. Specific layout, navigation, charts, picture options and badge presentation remain undecided.

### GM-074 | No character classes

The game does not include character classes. All players develop their own combinations of the seven core attributes and skills without predefined archetypes or class restrictions. Character identity is expressed through vision, priorities, attributes, skills, ranks and achievements.

### GM-075 | Single-player gameplay

YOLO Leveling is a single-player experience focused on individual personal development. No multiplayer mechanics, friend systems, leaderboards, shared quests or competitive gameplay are included. Players evaluate progress against their own previous accomplishments rather than other players.

### GM-076 | Player-configurable notifications

System messages appear in-app. Players can individually enable or disable categories of push notifications. Notifications cover meaningful progression events and actionable reminders (GD-049). Timing, frequency, wording, defaults and permission handling remain undecided. Notifications should support real-world development rather than maximize app engagement.

### GM-077 | One continuous character

Players maintain one continuous character throughout their lifetime. There is no gameplay reset or prestige mechanic. Permanent progression and accomplishments remain intact, subject to existing attribute decay rules. Players may change their character vision, priorities and goals without restarting. Account and personal data deletion are separate from gameplay resets.

## Phase 2 — Detailed game design

### GD-001 | Attribute boundaries

Each core attribute has an official definition and examples of qualifying activities. The system suggests relevant attributes and proportional XP weights, but players may override suggestions based on the intended purpose of a quest, consistent with GM-007 through GM-009. Individual definitions are established in GD-003; recommendation approach is defined in GD-004.

### GD-002 | Attribute identity

Core attributes retain their established names (GM-002) and use a hybrid presentation: immersive RPG-style descriptions accompanied by practical real-world applications. Individual descriptions and examples are established in GD-003. This presentation does not change XP allocation or progression mechanics.

### GD-003 | Core attribute definitions

| Attribute | RPG description | Real-world applications |
| --- | --- | --- |
| Strength | Forge your physical power and capabilities. | Resistance training, physical endurance, mobility and athletic performance. |
| Intelligence | Expand your knowledge and sharpen your mind. | Studying, reading, research, critical thinking, problem-solving and intellectual development. |
| Discipline | Master your impulses and command your actions. | Habit formation, time management, financial responsibility, focus and self-control. |
| Vitality | Restore your energy and strengthen your well-being. | Nutrition, sleep, recovery, hygiene, mental health and self-care. |
| Creativity | Transform imagination into reality. | Art, music, writing, design, crafting, invention and creative experimentation. |
| Charisma | Strengthen your presence and connection with others. | Communication, relationships, social skills, leadership, empathy and personal presentation. |
| Courage | Confront uncertainty and venture beyond your comfort zone. | Facing fears, taking calculated risks, asserting boundaries, embracing vulnerability and pursuing unfamiliar experiences. |

**Distinguishing overlapping attributes:**

- Strength vs. Vitality: physical capability vs. health and well-being.
- Intelligence vs. Creativity: understanding vs. creating.
- Discipline vs. Courage: overcoming internal resistance vs. confronting fear and uncertainty.
- Charisma vs. Courage: connecting with others vs. overcoming social fears.
- Discipline vs. Vitality: maintaining healthy behaviors vs. benefiting from them.

Activities may develop multiple attributes according to GM-007 through GM-009 and GD-001. For example, a public presentation could allocate 50% Charisma, 30% Courage and 20% Intelligence. This is illustrative, not a mandatory allocation.

### GD-004 | Attribute weight recommendations

The incremental hybrid approach is selected, consistent with GM-007 through GM-009 and GD-001.

- **MVP:** Predefined quest templates provide suggested attribute weights. Remember previous player selections for the same quest; new custom quests without applicable suggestions use manual allocation.
- **Future:** Rule-based recommendations using categories and keywords.
- **Future:** AI-powered, context-aware personalized recommendations, subject to evaluation of their value.

Players retain final control over attribute selection and weights before accepting a quest. Final weights must total 100%. Future recommendation capabilities are deferred beyond the MVP; detailed rules and AI implementation remain undecided.

### GD-005 | Quest difficulty criteria

Quest difficulty uses multidimensional descriptive guidance, consistent with GM-010 through GM-013. Players consider time commitment, physical effort, mental effort, emotional challenge, complexity and personal resistance. An activity need not be challenging in every dimension to qualify for a higher difficulty tier. These factors are guidance, not a mandatory scoring questionnaire. Players retain final control over difficulty based on their personal abilities and circumstances. Existing difficulty tiers and XP rewards remain unchanged. Tier-specific descriptions are defined in GD-006.

### GD-006 | Difficulty tier definitions

| Tier | XP | Definition | Illustrative examples |
| --- | ---: | --- | --- |
| Trivial | 10 | Requires minimal effort, commitment or resistance. Easily accomplished under normal circumstances. | Take vitamins, make the bed, water plants. |
| Easy | 20 | Requires modest effort or intentional action but remains comfortably within the player's capabilities. | Read a chapter, take a walk, prepare a healthy meal. |
| Moderate | 30 | Requires meaningful effort, sustained attention or some degree of discomfort. | Complete a workout, practice a skill for an hour, organize a room. |
| Hard | 50 | Requires substantial effort, determination or pushing beyond familiar capabilities. | Attend a social event alone, complete a challenging assignment, have a difficult conversation. |
| Very Hard | 80 | Requires significant commitment, advanced abilities or overcoming considerable personal resistance. | Deliver a public speech, complete a complex painting, pass a challenging exam. |
| Exceptional | 130 | Represents an extraordinary personal challenge that pushes the player substantially beyond their established capabilities or comfort zone. | Run a first marathon, defend a thesis, overcome a deeply rooted fear. |

**Design principles:**

- Difficulty is relative to the individual player.
- Difficulty can decrease as the player develops their abilities.
- Duration alone does not determine difficulty.
- Exceptional quests do not need to be rare or life-changing.
- Examples are guidance, not fixed difficulty assignments.

Consistent with GM-011 through GM-013 and GD-005. Difficulty colors remain undecided.

### GD-007 | Quest difficulty reassessment trigger

Completion-based reassessment is selected (GM-040). The system suggests reassessing difficulty after a predetermined number of completions of the same quest. Players may retain, increase or decrease difficulty and may manually reassess at any time. Difficulty never changes automatically; changes apply only to future completions. The completion threshold is defined in GD-008; prompt handling is defined in GD-009.

### GD-008 | Difficulty reassessment frequency

The system suggests reassessing quest difficulty after every 10 completions of the same quest, including recurring and repeatable quests (GM-040, GD-007). This is an initial balancing value subject to playtesting. Prompt handling is defined in GD-009; completion counter reset behavior is defined in GD-010.

### GD-009 | Difficulty reassessment prompt handling

When a quest becomes eligible for difficulty reassessment (GD-007, GD-008), the system generates a non-blocking in-app system message and displays a quest-specific indicator. Both represent the same pending reassessment; addressing either clears both. Players can continue completing quests without addressing the suggestion. Counter reset behavior is defined in GD-010; detailed interface design remains undecided.

### GD-010 | Difficulty reassessment counter reset

The completion counter resets when the player reviews quest difficulty, whether they retain or change the rating. Manual difficulty changes also reset the counter. The next reassessment becomes available after 10 additional completions of the same quest (GD-008). Ignoring a pending reassessment does not generate duplicate notifications (GD-009). Historical completion records and previously earned XP remain unchanged (GM-040).

### GD-011 | Recurring quest scheduling

Recurring quests support customizable calendar-based schedules (including selected weekdays, interval-based recurrence and monthly calendar patterns) and flexible frequency-based schedules (such as three completions per week or five per month). Players choose when to complete flexible-frequency occurrences within the scheduled period. Each required completion independently awards normal quest XP (GM-033, GM-036). Flexible-frequency completion limits are defined in GD-012. Period boundaries are defined in GD-014; other scheduling limits and missed occurrence behavior remain undecided, subject to GM-038.

### GD-012 | Flexible-frequency completion limits

Flexible-frequency recurring quest targets represent minimum goals, not maximum limits (GD-011). Players may exceed the scheduled target without a completion cap. Every fully completed occurrence awards normal character and attribute XP independently, including completions beyond the target (GM-036); no bonus XP applies. Carryover is defined in GD-013.

### GD-013 | Excess completion carryover

Flexible-frequency scheduling periods are independent (GD-011, GD-012). Each new period starts with zero completions toward its own target. Excess completions do not carry forward. Previously earned XP, progression and accomplishment records remain intact. Existing attribute decay rules remain unchanged. Period boundaries are defined in GD-014; missed occurrence handling remains undecided.

### GD-014 | Recurring quest period boundaries

Recurring quest periods are calendar-aligned (GD-011, GD-013). Daily periods run midnight to midnight; weekly periods run according to the global starting weekday preference (GD-018), defaulting to Monday through Sunday; monthly periods run from the first through the last day of the month; yearly periods run January 1 through December 31. Shortened initial flexible-frequency periods are defined in GD-015. Preferred starting weekdays are defined in GD-018; time zones are defined in GD-020; detailed alignment of multi-unit intervals remain undecided.

### GD-015 | Shortened initial scheduling periods

When a flexible-frequency recurring quest begins partway through a calendar period, the initial partial period is optional (GD-011, GD-014). Players may complete the quest immediately and earn normal XP for each completion, but no mandatory completion target applies until the next full calendar period. Initial completions do not carry forward (GD-013). Previously earned XP and accomplishment records remain intact. Calendar-specific occurrence handling remains separate.

### GD-016 | Default missed occurrence behavior

Missed recurring quest occurrences expire at the end of their scheduled period by default (GM-038). Players may override this setting for individual quests so missed occurrences remain overdue and available for completion at their normal XP reward. Expiration does not deduct previously earned XP or impose additional penalties. Existing attribute decay rules remain unchanged. Detailed handling of overdue flexible-frequency occurrences is defined in GD-017.

### GD-017 | Overdue flexible-frequency completions

For flexible-frequency recurring quests configured to retain missed occurrences (GM-038, GD-016), new completions satisfy the current period target first. Additional completions satisfy overdue occurrences in chronological order, oldest first. Each completion awards normal XP only once, retains its actual completion date in activity history, and satisfies no more than one occurrence. Excess completions never carry forward into future periods (GD-013).

### GD-018 | Preferred starting weekday

Players select a global preferred starting weekday in game settings, defaulting to Monday. This preference applies to all weekly recurring quest periods and weekly progress reports (GD-014). Individual quests cannot override it. Preference changes take effect immediately (GD-019).

### GD-019 | Changing the starting weekday

Changes to the global starting weekday preference take effect immediately (GD-018). The current weekly scheduling period is recalculated using the new preference. Completions may shift between scheduling periods, but previously earned XP and actual activity completion dates remain unchanged. Detailed reconciliation of expired and overdue occurrences and historical weekly reports remains undecided.

### GD-020 | Scheduling time zones

Quest availability, deadlines and recurring scheduling periods automatically follow the device’s current local time zone. No manual time zone configuration is required. Travel and daylight saving time may produce shorter or longer scheduling periods. Previously earned XP remains unchanged. Historical timestamp handling and reconciliation of occurrences across time zone transitions remain undecided.

### GD-021 | Recurring quest end conditions

Recurring quests support three mutually exclusive end conditions: indefinite recurrence until manually deactivated (default), a specified end date, or a specified number of successful completions. Reaching an endpoint does not award bonus XP or remove previously earned progression. Ended quest lifecycle is defined in GD-022; overdue occurrence handling at the endpoint and partial final period rules remain undecided.

### GD-022 | Ended recurring quest lifecycle

When a recurring quest reaches its configured endpoint (GD-021), the system offers three choices: complete the quest as a permanent accomplishment, extend the quest by establishing a new endpoint, or continue indefinitely as an ongoing routine. Existing completion history and previously earned XP are preserved regardless of the choice. Automatic completion and availability after reaching the endpoint are defined in GD-023.

### GD-023 | Quest availability after reaching an endpoint

Upon reaching its configured endpoint, a recurring quest automatically enters a completed state and becomes unavailable for additional completions (GD-021, GD-022). A non-blocking system message offers extension or indefinite continuation. No response is required; the quest remains completed unless extended or continued. Previously earned XP and completion history are preserved. Detailed reactivation and overdue occurrence handling remain undecided.

### GD-025 | Character rank identity

Character ranks represent stages of personal transformation and self-mastery, combining fantasy RPG elements with real-world character development (GM-049). Ranks emphasize becoming a more capable version of oneself rather than power or prestige alone. Ten ranks are confirmed in GD-026. Names are defined in GD-027; thresholds are defined in GD-028; visual identity remains undecided. GD-024 (recurring quest reactivation) remains deferred.

### GD-026 | Number of character ranks

Character progression has ten distinct named ranks following the personal evolution theme (GD-025, GM-049). Reaching the highest rank does not end the game; character levels, attribute development, skill progression and other accomplishments remain available indefinitely under their existing rules. Rank names are defined in GD-027; level thresholds are defined in GD-028; visual identity remains undecided.

### GD-027 | Official character rank names

The Awakening rank system is approved. The ten ranks in ascending order are Awakened, Seeker, Pathfinder, Adept, Vanguard, Paragon, Ascendant, Sovereign, Transcendent and Eternal. Awakened is the starting rank; Eternal is the highest rank. Level thresholds are defined in GD-028; visual identity remains undecided. Illustrative colors and icons are not approved visual assets.

### GD-028 | Character rank progression thresholds

Awakened is granted at level 1. Each later threshold is the minimum character level for that rank. Promotion also requires one campaign completion during the current rank (GM-050, GM-051).

| Rank | Character level |
|---|---:|
| Awakened | 1 |
| Seeker | 4 |
| Pathfinder | 10 |
| Adept | 18 |
| Vanguard | 28 |
| Paragon | 40 |
| Ascendant | 60 |
| Sovereign | 84 |
| Transcendent | 112 |
| Eternal | 144 |

Character leveling remains unlimited. Thresholds avoid the digit 5; the multiples-of-seven alternatives were not selected.

### GD-029 | Showing rank progress

Show both requirements from the start of each rank, including campaign progress (0/1 or 1/1). While the campaign is outstanding, give occasional in-app reminders and remind the player when they reach the level threshold. Respect notification preferences. Stop reminders for that rank once the campaign is complete. Celebrate each promotion once. At Eternal, hide next-rank requirements and reminders while ordinary progression continues.

### GD-030 | Skill mastery milestones

Skills have multiple named mastery tiers recognizing increasingly advanced proficiency (GM-048). Each skill displays its numerical level and current mastery title. Mastery recognition is permanent; skill leveling continues indefinitely beyond the highest tier. Skill mastery is independent of character ranks. Tier names and thresholds are defined in GD-031; specific rewards are defined in GD-040.

### GD-031 | Skill mastery tiers and thresholds

The seven-tier RPG mastery system is approved (GM-048, GD-030). Titles unlock at the following skill levels:

| Mastery title | Skill level |
|---|---:|
| Novice | 1 |
| Student | 7 |
| Apprentice | 14 |
| Expert | 28 |
| Master | 42 |
| Grandmaster | 84 |
| Virtuoso | 144 |

Mastery recognition is permanent, and numerical skill levels remain unlimited. Titles represent in-game progression rather than independently verified real-world expertise. Visual identity and specific rewards are defined in GD-040.

### GD-032 | Achievement discovery

The collection counts each available achievement once, including locked secrets. Show the number earned out of that total (GM-058).

| Collection entry | What the player sees |
| --- | --- |
| Visible, locked | Name, description, unlock requirements, rarity, individual progress and locked badge artwork |
| Secret, locked | A generic lock and “Secret Achievement” label with no identifying details or progress |
| Unlocked, either visibility | Full details, rarity, earned badge and unlock date |

Unlocking replaces the locked entry in place and increases the earned count. Immediate undo restores the previous collection state, including any prior progress or secret placeholder (GM-069).

### GD-033 | Achievement rarity

Achievements use traditional RPG rarity classifications based on predefined unlock difficulty, not comparative player statistics. Each achievement has its own rarity; progressive achievement series are not required. Only locked secret achievements conceal their rarity (GM-058, GD-032). Official rarity names and tier count are defined in GD-034; detailed classification criteria remain undecided.

### GD-034 | Achievement rarity tiers

The seven-tier Prestige rarity system is approved (GD-033, GM-058). In ascending order: Common, Uncommon, Rare, Epic, Legendary, Mythic and Divine. Divine is reserved for the most extraordinary accomplishments. Rarity is cosmetic and does not affect XP or character progression. Example achievements, colors and icons remain illustrative; detailed classification criteria and visual identity remain undecided.

### GD-035 | Achievement rewards

Collectible achievement badges only are approved (GM-059). Badges represent accomplishments and rarity classifications. Achievements do not unlock equipable character titles, profile frames, interface themes or special visual effects. Badges are cosmetic and do not affect progression. Badge designs remain undecided.

### GD-036 | Achievement library structure

A diverse built-in achievement library is approved (GM-057). It combines progression milestones, behavioral patterns, dedication, exploration and unique accomplishments. Seven proposed categories are Character Evolution, Attribute Development, Skill Mastery, Quest Accomplishments, Campaign Conquest, Dedication and Hidden Wonders. Category names, individual achievements and unlock conditions remain to be finalized. Apply the visibility, rarity and badge rules in GD-032 through GD-035.

### GD-037 | Campaign creation

An incremental approach is approved (GM-053). The initial release supports custom campaigns created from scratch and customizable built-in campaign templates. Personalized campaign recommendations based on character vision, development priorities, attributes and skills are deferred to future releases. Recommended campaigns remain customizable.

### GD-038 | Campaign progress calculation

Equal quest weighting is approved (GM-055). Each associated quest contributes equally to overall campaign progress, regardless of difficulty, XP value or required completion count. Partial progress contributes proportionally to the quest’s share; recurring and repeatable quest contributions are capped at their required completion targets. All required objectives must be completed to finish the campaign. No additional campaign XP is awarded (GM-056). Detailed tracking rules remain pending.

### GD-039 | Campaign completion experience

A campaign accomplishment summary is approved (GM-056). Completion triggers a celebration and displays objectives completed, total quest completions, character XP earned, attribute XP earned and elapsed campaign duration. The summary remains accessible in completed campaign history. Displayed XP represents previously earned quest XP, not a bonus. No personal reflection feature is required. Detailed visual design and statistical aggregation rules remain pending.

### GD-040 | Skill mastery rewards

Mastery title advancement and a special celebration are approved (GM-048, GD-030, GD-031). Certain mastery milestones also unlock collectible achievement badges through the existing achievement system. These rewards do not grant bonus XP, modify progression rates or unlock exclusive gameplay features. Specific achievements, rarity classifications, unlock conditions and celebration designs remain pending.

### GD-041 | Character vision structure

A hybrid character vision is approved (GM-062, GM-063). It combines a personal vision statement, structured attribute priorities and specific development aspirations. These guide recommendations only and do not affect XP, restrict gameplay or impose character classes. Structured priorities can support initial recommendation functionality; written statements and aspirations can support advanced future recommendations. Initial onboarding is governed by GD-046; recommendation implementation remains pending; editing is governed by GD-043.

### GD-042 | Attribute priority selection

Independent priority levels are approved (GM-062, GM-063). Players assign Low, Medium or High priority to each of the seven attributes independently, without limits on how many share a priority. Priorities influence recommendations only and do not affect XP, decay, quest availability or progression. Default priority values remain pending; editing is governed by GD-043.

### GD-043 | Character vision evolution

Editable vision with evolution history is approved (GM-062). Players may freely update their vision statement, attribute priorities and development aspirations at any time. Previous versions are preserved in chronological history. Changes do not reset progression or affect previously earned XP. No periodic review prompts are included. Detailed version-saving rules are deferred to technical design.

### GD-044 | Quest discovery and recommendations

A browseable quest library with personalized recommendations is approved (GM-034). Players browse predefined templates by attribute and difficulty, receive recommendations of existing templates based on their attribute priorities, customize templates before adding them, or create quests from scratch. Dynamically generated quests and advanced quest recommendation algorithms are not approved. Recommendations remain optional. Template content and selection rules remain pending.

### GD-045 | Character development analytics

Historical progression analytics are approved (GM-060). Players can view current statistics and historical charts for character level and XP, attribute and skill development, quest completion activity, campaign accomplishments and achievement collection progress. Analytics are descriptive rather than judgmental, without additional performance scores, streaks, penalties or automatically generated personal insights. Specific metrics, reporting periods and chart designs remain pending.

### GD-046 | Character creation experience

Guided character creation is approved (GM-070). Players choose a character name and optional profile picture, learn about the seven core attributes, set individual attribute priority levels, and enter gameplay as a Level 1 Awakened. Full character vision, development aspirations, skills and quests can be established after entering gameplay. All core features remain accessible from level 1 (GM-071). Detailed interface design remains pending.

### GD-047 | Introductory journey

A narrative-driven introductory journey is approved (GM-070–GM-072). Optional short RPG-inspired chapters centered on personal transformation introduce quests, XP, character vision, skills, mastery and campaigns. All core features remain accessible from level 1. Tutorial and configuration activities award no XP; real-world quest completions award normal XP. Completing the journey unlocks a collectible achievement badge. Specific narrative, chapter names, objectives and badge details remain pending.

### GD-048 | Character profile presentation

A hybrid RPG character profile is approved (GM-073). It combines traditional RPG statistics (rank, level, XP, attributes and progression), personal identity and character vision (statement, attribute priorities and aspirations), and character legacy (achievements, campaign accomplishments, quest statistics and skill mastery). Specific layout, navigation, charts and visual styling remain pending; illustrative tabs and featured badges are not finalized.

### GD-049 | Notification philosophy

Progression and actionable reminders are approved (GM-076). Notifications cover character and attribute advancement, rank advancement and outstanding campaign requirements, skill mastery advancement, achievement unlocks, campaign completion, scheduled quests, approaching deadlines and approaching attribute decay thresholds. Players retain individual push notification category controls. Unsolicited motivational messages and proactive quest recommendation notifications are excluded. Timing, frequency, wording, defaults and permission handling remain pending.

### GD-050 | Attribute rank names

Seven named attribute ranks are approved, representing the manifestation of inner potential. Each core attribute uses the same ascending rank sequence, independently of character ranks and skill mastery titles.

| Tier | Attribute rank |
|---:|---|
| 1 | Dormant |
| 2 | Ignited |
| 3 | Luminous |
| 4 | Emergent |
| 5 | Radiant |
| 6 | Manifested |
| 7 | Boundless |

The naming direction complements the proposed celestial constellation manifestation visuals. Rank permanence is defined in GD-052. Rank rewards are defined in GD-053; exact visual stages remain undecided. Existing attribute leveling and decay mechanics (GM-016 through GM-032) remain unchanged.

### GD-051 | Attribute rank progression thresholds

The balanced progression is approved. Each core attribute uses the following independent level thresholds (GD-050, GM-017).

| Attribute rank | Attribute level | Cumulative XP |
|---|---:|---:|
| Dormant | 1 | 0 |
| Ignited | 4 | 180 |
| Luminous | 10 | 810 |
| Emergent | 21 | 2,900 |
| Radiant | 35 | 7,310 |
| Manifested | 63 | 22,010 |
| Boundless | 98 | 51,410 |

Numerical attribute progression remains unlimited. These initial thresholds are subject to playtesting. Rank permanence is defined in GD-052. Rank rewards are defined in GD-053; detailed visuals remain undecided.

### GD-052 | Attribute rank permanence

Earned attribute ranks are permanent and reflect the highest rank achieved independently for each attribute (GD-050, GD-051). Attribute XP and numerical levels remain subject to existing inactivity decay rules (GM-020 through GM-032). Decay does not revoke earned ranks or unlocked constellation illustrations. Recovering lost levels does not require earning previously achieved ranks again. Rank rewards are defined in GD-053; detailed visual presentation remains undecided.

### GD-053 | Attribute rank advancement rewards

Visual evolution and a special animated celebration are approved. Upon first reaching a new attribute rank threshold (GD-051), the player permanently unlocks the rank title and its corresponding constellation visual stage (GD-052). No additional XP, rank-specific achievement badges or gameplay benefits are awarded by this mechanic. Recovering lost attribute levels does not repeat rank advancement celebrations. Existing achievement mechanics remain unchanged. Detailed visual stages and celebration animation design remain undecided.

### GD-054 | Custom attribute constellations

Each core attribute is represented by an original animal constellation rather than an existing astronomical or zodiac constellation.

| Attribute | Animal |
|---|---|
| Strength | Panther |
| Intelligence | Raven |
| Discipline | Wolf |
| Vitality | Snake |
| Creativity | Chameleon |
| Charisma | Peacock |
| Courage | Scorpion |

The visual direction progresses from constellation lines to glowing stars and a revealed animal illustration. Exact artwork and mapping to the seven attribute ranks remain pending (GD-050 through GD-053).

## Phase 3 — UX and interface design

### UX-001 | Primary navigation approach

Hybrid RPG and productivity navigation is approved. An immersive character status dashboard is combined with persistent navigation and quick access to everyday actions. The interface should remain clean and uncluttered while retaining an RPG identity. Navigation destinations are defined in UX-002; final labels and layouts remain undecided (GM-073, GD-048).

### UX-002 | Primary navigation destinations

The balanced navigation structure is approved: Status, Quests, Log, Skills and Campaigns. Log is a central quick action for recording activities; Status includes character progression, attributes and constellations. Final labels, logging workflow and detailed layouts remain pending.

### UX-003 | Default launch screen

The Status screen is the default launch destination after initial character creation. This reinforces character development as the central gameplay experience. Status screen organization is defined in UX-004.

### UX-004 | Status screen organization

An overview with drill-downs is approved. The Status screen presents a concise character overview with dedicated detail screens for attributes, character vision, achievements and historical progression. Information is progressively disclosed to minimize clutter. The attribute overview layout is defined in UX-005; detailed screen designs remain pending.

### UX-005 | Attribute overview layout

An interactive celestial wheel is approved. The seven custom animal constellations (GD-054) surround the central character level on the Status screen. Selecting an attribute opens its dedicated detail screen (UX-004). Information density is defined in UX-006. Constellation positioning, accessibility alternatives and detailed visual styling remain pending.

### UX-006 | Celestial wheel information density

Names and numerical levels are approved. Each constellation displays its attribute name and current numerical level. Artwork reflects the highest permanently earned attribute rank (GD-052, GD-053). Detailed progression information is available on the attribute detail screen. Decay indicators remain pending (UX-007).

### UX-007 | Attribute decay visibility

A subtle maintenance status indicator is approved for the celestial wheel. Attributes approaching decay and attributes experiencing active XP loss have distinguishable indicators; attributes not requiring attention display no indicator. Permanently unlocked constellation artwork remains unchanged (GD-052, GD-053). Warning threshold is defined in UX-008. Exact icons, colors and accessible status descriptions remain pending. Existing inactivity and decay mechanics remain unchanged (GM-020 through GM-032).

### UX-008 | Approaching decay warning threshold

The warning begins during the final 20% of the applicable attribute inactivity grace period, capped at seven days (UX-007, GM-021 through GM-024). The warning is informational and does not alter decay or maintenance mechanics. Fractional-day rounding and precise timing remain pending.

### UX-009 | Attribute detail screen layout

A tabbed detail screen is approved. Selecting a constellation opens a dedicated attribute screen featuring prominent constellation artwork, current numerical level and permanently earned rank, with separate tabs for overview, associated skills and progression history. Overview content is defined in UX-010; exact tab labels, remaining tab content and visual styling remain pending. Existing progression and decay mechanics remain unchanged.

### UX-010 | Attribute overview content

Balanced overview content is approved. The attribute detail overview presents constellation artwork, attribute description, current numerical level, permanently earned rank, XP progress toward the next level, next rank and its threshold, maintenance countdown or applicable status, and development priority. Additional historical statistics are not required in the overview; their inclusion in History remains pending. Associated skills tab layout is defined in UX-011. Existing progression and decay mechanics remain unchanged.

### UX-011 | Attribute skills tab layout

Skill progression cards are approved. Each associated skill is displayed as a selectable card containing its name, current level, earned rank and XP progress toward the next level. Selecting a card opens the corresponding skill detail screen. Exact card styling and skill detail layout remain pending. Attribute history tab layout is defined in UX-012. Existing progression mechanics remain unchanged.

### UX-012 | Attribute history tab layout

A progression graph and chronological activity timeline are approved. The graph displays historical attribute levels, including increases and decreases. The timeline records XP changes, level changes and rank unlocks. Graph time ranges are defined in UX-013; timeline filtering is defined in UX-014; detailed historical statistics and visual styling remain pending. Existing progression and decay mechanics remain unchanged.

### UX-013 | Attribute history graph time ranges

Four predefined graph time ranges are approved: 7 days, 30 days, 90 days and all time. Players can switch between these ranges on the attribute History tab (UX-012). The default range and graph rendering style remain pending. Timeline filtering is defined in UX-014. Existing progression and decay mechanics remain unchanged.

### UX-014 | Attribute history timeline filtering

Category filters are approved for the attribute History timeline: All, Milestones, XP Earned and Decay. The default filter and precise event classification remain pending. Existing progression and decay mechanics remain unchanged.

### UX-015 | Character Status screen hierarchy

Constellation-first hierarchy is approved. The celestial wheel is the dominant visual element on the default Status screen, emphasizing character development and the seven attributes. Character vision, active campaign and recent achievements remain accessible below the wheel. Character identity presentation is pending (UX-016). Existing progression mechanics remain unchanged.

## Pending decisions

- [ ] Attribute history default graph range and rendering (UX-013), timeline filter defaults and event classification (UX-014) and historical statistics (UX-012), skill card styling and skill detail layout (UX-011), and exact tab labels (UX-009, UX-010), warning threshold rounding and timing (UX-008), maintenance indicator styling and accessible status descriptions (UX-007), constellation positioning, accessibility alternatives and detailed Status screens (UX-004 through UX-006), character identity presentation (UX-016), final navigation labels and logging workflow (UX-001, UX-002).

- [ ] Detailed constellation manifestation visuals and rank advancement celebration animation design (GD-050 through GD-053).

- [ ] Detailed future rule-based and AI-powered attribute recommendation implementation (GD-004; deferred).
- [ ] Difficulty color palette (interface design).
- [ ] Other XP earning rules; difficulty tier guidance is defined in GD-006.
- [ ] Attribute decay fractional XP handling, daily processing details (GM-020 through GM-032).
- [ ] Other quest failure conditions, if any (GM-038, GD-016, GD-017).
- [ ] Future XP bonuses (optional; deferred beyond the initial release).
- [ ] Overdue occurrences at endpoints, partial final periods (GD-021), and detailed reactivation rules after automatic completion (GD-023).
- [ ] Quest scheduling limits, time zone transition reconciliation (GD-020), reconciliation of expired and overdue occurrences and historical weekly reports after weekday changes (GD-019), multi-unit interval alignment and detailed tracking rules (GM-035, GD-014).
- [ ] Quest template library and priority-based template recommendation rules (GM-034, GD-044).
- [ ] Skill mastery achievement definitions and celebration visual design (GD-040).
- [ ] Campaign template library and future personalized campaign recommendation implementation (GD-037).
- [ ] Campaign celebration visual designs and summary statistical aggregation rules (GD-039), collectible achievements, empty campaigns, moving quests between campaigns, campaign series organization, sequel implementation timing, and associated quest handling during archival, restoration and deletion (GM-053 through GM-056, GM-064 through GM-068), and other supporting mechanics.

- [ ] Individual built-in achievements, visibility assignments, category names and unlock conditions (GM-057, GD-036), detailed rarity classification criteria (GD-033, GD-034), badge visual designs (GM-059, GD-035).

- [ ] Historical progression and consistency metrics, reporting periods and visualizations (GM-060, GD-045).

- [ ] Detailed character vision onboarding interface, default priority values, version-saving details and recommendation implementation (GM-062, GM-063, GD-041–GD-044).

- [ ] Detailed undo interaction, whether a separate completion confirmation is needed, and transactional rollback implementation and interruption handling (GM-069).

- [ ] Character creation interface (GD-046), introductory narrative, chapter names and objectives (GM-070, GD-047), feature discovery triggers and contextual guidance design (GM-071), and introductory achievement name, unlock requirements and badge design (GM-072).

- [ ] Detailed character profile layout, navigation, charts, picture options and badge presentation (GM-073, GD-048).

- [ ] Notification timing, frequency, wording, default settings and permission handling (GM-076, GD-049).

All pending items are discussion topics, not approved mechanics.
