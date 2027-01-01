export const DIFFICULTY_TIERS = [
  "trivial",
  "easy",
  "moderate",
  "hard",
  "very_hard",
  "exceptional",
] as const;

export type DifficultyTier = (typeof DIFFICULTY_TIERS)[number];

export type DifficultyXpMap = Readonly<Record<DifficultyTier, number>>;
