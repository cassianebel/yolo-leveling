import { describe, expect, it } from "vitest";

import {
  createInitialQuestProgress,
  type CompletionRequirement,
  type Quest,
  createInitialQuestInstance,
} from "./quest";

const checklist: CompletionRequirement = {
  method: "checklist",
  items: [
    { id: "001", label: "item one" },
    { id: "002", label: "item two" },
  ],
};

describe("Quest progress initialization", () => {
  it("initiates a simple quest as not completed", () => {
    expect(createInitialQuestProgress({ method: "simple" })).toEqual({
      method: "simple",
      completed: false,
    });
  });

  it("initiates a duration quest with zero elapsed minutes", () => {
    expect(
      createInitialQuestProgress({ method: "duration", targetMinutes: 30 }),
    ).toEqual({
      method: "duration",
      elapsedMinutes: 0,
    });
  });

  it("initiates a quantity quest with zero current quantity", () => {
    expect(
      createInitialQuestProgress({ method: "quantity", targetQuantity: 50 }),
    ).toEqual({
      method: "quantity",
      currentQuantity: 0,
    });
  });

  it("initiates a checklist quest with zero completed items", () => {
    expect(createInitialQuestProgress(checklist)).toEqual({
      method: "checklist",
      completedItemIds: [],
    });
  });

  it("creates indepentent completed item id arrays", () => {
    const questOne = createInitialQuestProgress(checklist);
    const questTwo = createInitialQuestProgress(checklist);

    if (questOne.method !== "checklist" || questTwo.method !== "checklist") {
      throw new Error("Expected checklist progress");
    }

    expect(questOne.completedItemIds).not.toBe(questTwo.completedItemIds);
  });
});

const quest: Quest = {
  id: "quest-001",
  playerId: "player-001",
  name: "Morning Workout",
  type: "one_time",
  recurrence: null,
  difficulty: "moderate",
  completion: { method: "duration", targetMinutes: 30 },
  attributeWeights: { strength: 70, vitality: 30 },
  skillSelections: {},
  deadline: "2027-01-02T12:00:00Z",
  createdAt: "2027-01-01T08:00:00Z",
};

describe("Quest instance creation", () => {
  function createTestInstance() {
    return createInitialQuestInstance(
      "instance-001",
      quest,
      "2027-01-01T08:01:00Z",
    );
  }
  it("preserves the provided instance ID", () => {
    expect(createTestInstance().id).toBe("instance-001");
  });

  it("references the correct parent quest ID", () => {
    expect(createTestInstance().questId).toBe("quest-001");
  });

  it("initiates the quest instance with an available status", () => {
    expect(createTestInstance().status).toBe("available");
  });

  it("initiates the quest instance with a null completion timestamp", () => {
    expect(createTestInstance().completedAt).toBeNull();
  });

  it("initiates the quest instance duration progress with zero elapsed minutes", () => {
    const questOne = createTestInstance();

    if (questOne.progress.method !== "duration") {
      throw new Error("Expected duration progress");
    }

    expect(questOne.progress.elapsedMinutes).toBe(0);
  });

  it("preserves the provided creation timestamp", () => {
    expect(createTestInstance().createdAt).toBe("2027-01-01T08:01:00Z");
  });

  it("inherits the parent quest's deadline", () => {
    expect(createTestInstance().deadline).toBe("2027-01-02T12:00:00Z");
  });

  it("has a null deadline if the parent quest does not have a deadline", () => {
    const questNoDeadline = { ...quest, deadline: null };
    expect(
      createInitialQuestInstance(
        "instance-001",
        questNoDeadline,
        "2027-01-01T08:01:00Z",
      ).deadline,
    ).toBeNull();
  });
});
