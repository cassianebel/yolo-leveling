export const CORE_ATTRIBUTES = [
  "strength",
  "intelligence",
  "discipline",
  "vitality",
  "creativity",
  "charisma",
  "courage",
] as const;

export type CoreAttribute = (typeof CORE_ATTRIBUTES)[number];

export interface AttributeProgress {
  readonly level: number;
  readonly accumulatedXp: number;
  readonly lastQualifyingActivityAt: string | null;
  readonly lastDecayProcessedAt: string | null;
}

export type AttributeProgressMap = Readonly<
  Record<CoreAttribute, AttributeProgress>
>;

export function createInitialAttributeProgress(): AttributeProgress {
  return {
    level: 1,
    accumulatedXp: 0,
    lastQualifyingActivityAt: null,
    lastDecayProcessedAt: null,
  };
}

export function createInitialAttributes(): AttributeProgressMap {
  return Object.fromEntries(
    CORE_ATTRIBUTES.map((attribute) => [
      attribute,
      createInitialAttributeProgress(),
    ]),
  ) as AttributeProgressMap;
}
