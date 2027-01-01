import type { CoreAttribute } from "./attributes";

export interface SkillProgress {
  readonly level: number;
  readonly accumulatedXp: number;
  readonly mastery: SkillMasteryTitle;
}

export function createInitialSkillProgress(): SkillProgress {
  return {
    level: 1,
    accumulatedXp: 0,
    mastery: "novice",
  };
}

export interface Skill {
  readonly id: string;
  readonly playerId: string;
  readonly name: string;
  readonly parentAttribute: CoreAttribute;
  readonly progress: SkillProgress;
  readonly createdAt: string;
}

export function createInitialSkill(
  skillId: string,
  playerId: string,
  name: string,
  parentAttribute: CoreAttribute,
  createdAt: string,
): Skill {
  return {
    id: skillId,
    playerId,
    name,
    parentAttribute,
    progress: createInitialSkillProgress(),
    createdAt,
  };
}

export const SKILL_MASTERY_TITLES = [
  "novice",
  "student",
  "apprentice",
  "expert",
  "master",
  "grandmaster",
  "virtuoso",
] as const;

export type SkillMasteryTitle = (typeof SKILL_MASTERY_TITLES)[number];

export type SkillMasteryThresholds = Readonly<
  Record<SkillMasteryTitle, number>
>;

export type QuestSkillSelections = Readonly<
  Partial<Record<CoreAttribute, string>>
>;
