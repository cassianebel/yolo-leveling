export const CHARACTER_RANKS = [
  "awakened",
  "seeker",
  "pathfinder",
  "adept",
  "vanguard",
  "paragon",
  "ascendant",
  "sovereign",
  "transcendent",
  "eternal",
] as const;

export type CharacterRank = (typeof CHARACTER_RANKS)[number];

export type CharacterRankThresholds = Readonly<Record<CharacterRank, number>>;
