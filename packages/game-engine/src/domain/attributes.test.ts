import { describe, expect, it } from "vitest";

import {
  CORE_ATTRIBUTES,
  createInitialAttributeProgress,
  createInitialAttributes,
} from "./attributes";

describe("Core attributes", () => {
  it("defines exactly seven core attributes", () => {
    expect(CORE_ATTRIBUTES).toHaveLength(7);
  });

  it("matches the approved game design", () => {
    expect(CORE_ATTRIBUTES).toEqual([
      "strength",
      "intelligence",
      "discipline",
      "vitality",
      "creativity",
      "charisma",
      "courage",
    ]);
  });

  it("contains no duplicate attributes", () => {
    const uniqueAttributes = new Set(CORE_ATTRIBUTES);

    expect(uniqueAttributes.size).toBe(CORE_ATTRIBUTES.length);
  });

  it("initializes attributes with the correct starting values", () => {
    expect(createInitialAttributeProgress()).toEqual({
      level: 1,
      accumulatedXp: 0,
      lastQualifyingActivityAt: null,
      lastDecayProcessedAt: null,
    });
  });

  it("initializes every core attribute", () => {
    const attributes = createInitialAttributes();

    expect(Object.keys(attributes)).toEqual(CORE_ATTRIBUTES);
  });

  it("gives every attribute the correct starting values", () => {
    const attributes = createInitialAttributes();

    for (const attribute of CORE_ATTRIBUTES) {
      expect(attributes[attribute]).toEqual({
        level: 1,
        accumulatedXp: 0,
        lastQualifyingActivityAt: null,
        lastDecayProcessedAt: null,
      });
    }
  });

  it("creates independent progression objects", () => {
    const attributes = createInitialAttributes();

    expect(attributes.strength).not.toBe(attributes.intelligence);
  });
});
