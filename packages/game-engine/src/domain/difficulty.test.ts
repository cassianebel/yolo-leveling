import { describe, expect, it } from "vitest";

import { DIFFICULTY_TIERS, type DifficultyXpMap } from "./difficulty";

describe("Difficulty tiers", () => {
  it("defines exactly 6 difficulty tiers", () => {
    expect(DIFFICULTY_TIERS).toHaveLength(6);
  });

  it("matches the approved game design tiers", () => {
    expect(DIFFICULTY_TIERS).toEqual([
      "trivial",
      "easy",
      "moderate",
      "hard",
      "very_hard",
      "exceptional",
    ]);
  });

  it("contains no duplicate tiers", () => {
    const uniqueTiers = new Set(DIFFICULTY_TIERS);

    expect(uniqueTiers.size).toBe(DIFFICULTY_TIERS.length);
  });
});
