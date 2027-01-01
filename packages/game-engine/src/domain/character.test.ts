import { describe, expect, it } from "vitest";

import {
  createInitialCharacterProgress,
  createInitialCharacter,
} from "./character";

import { CORE_ATTRIBUTES, createInitialAttributes } from "./attributes";

describe("Character progression", () => {
  it("starts a newly created character at level 1, awakened rank, and zero XP", () => {
    expect(createInitialCharacterProgress()).toEqual({
      level: 1,
      accumulatedXp: 0,
      rank: "awakened",
      campaignsCompletedAtCurrentRank: 0,
    });
  });

  it("creates independent progression objects", () => {
    const characterOne = createInitialCharacterProgress();
    const characterTwo = createInitialCharacterProgress();

    expect(characterOne).not.toBe(characterTwo);
  });
});

describe("Character creation", () => {
  it("preserves the provided character name", () => {
    expect(createInitialCharacter("Cassia").name).toBe("Cassia");
  });

  it("starts a character at level 1, awakened rank, and zero XP", () => {
    expect(createInitialCharacter("Cassia").progress).toEqual({
      level: 1,
      accumulatedXp: 0,
      rank: "awakened",
      campaignsCompletedAtCurrentRank: 0,
    });
  });

  it("starts a character with all seven core attributes", () => {
    const attributes = createInitialCharacter("Cassia").attributes;

    expect(Object.keys(attributes)).toEqual(CORE_ATTRIBUTES);
  });

  it("creates independent attribute maps for separate characters", () => {
    const characterOne = createInitialCharacter("Cassia");
    const characterTwo = createInitialCharacter("Alex");

    expect(characterOne.attributes).not.toBe(characterTwo.attributes);

    for (const attribute of CORE_ATTRIBUTES) {
      expect(characterOne.attributes[attribute]).not.toBe(
        characterTwo.attributes[attribute],
      );
    }
  });
});
