import type { CoreAttribute } from "./attributes";
import type { DifficultyTier } from "./difficulty";
import type { Recurrence } from "./recurrence";
import type { QuestSkillSelections } from "./skill";

export const QUEST_TYPES = ["one_time", "recurring", "repeatable"] as const;

export type QuestType = (typeof QUEST_TYPES)[number];

export const COMPLETION_METHODS = [
  "simple",
  "duration",
  "quantity",
  "checklist",
] as const;

export type CompletionMethod = (typeof COMPLETION_METHODS)[number];

export interface ChecklistItem {
  readonly id: string;
  readonly label: string;
}

export type CompletionRequirement =
  | {
      readonly method: "simple";
    }
  | {
      readonly method: "duration";
      readonly targetMinutes: number;
    }
  | {
      readonly method: "quantity";
      readonly targetQuantity: number;
    }
  | {
      readonly method: "checklist";
      readonly items: readonly ChecklistItem[];
    };

export type AttributeWeights = Readonly<Partial<Record<CoreAttribute, number>>>;

export type Quest = QuestRecurrenceState & {
  readonly id: string;
  readonly playerId: string;
  readonly name: string;
  readonly difficulty: DifficultyTier;
  readonly completion: CompletionRequirement;
  readonly attributeWeights: AttributeWeights;
  readonly skillSelections: QuestSkillSelections;
  readonly deadline: string | null;
  readonly createdAt: string;
};

export type QuestProgress =
  | {
      readonly method: "simple";
      readonly completed: boolean;
    }
  | {
      readonly method: "duration";
      readonly elapsedMinutes: number;
    }
  | {
      readonly method: "quantity";
      readonly currentQuantity: number;
    }
  | {
      readonly method: "checklist";
      readonly completedItemIds: readonly string[];
    };

export function createInitialQuestProgress(
  requirement: CompletionRequirement,
): QuestProgress {
  switch (requirement.method) {
    case "simple":
      return {
        method: requirement.method,
        completed: false,
      };
    case "duration":
      return {
        method: requirement.method,
        elapsedMinutes: 0,
      };
    case "quantity":
      return {
        method: requirement.method,
        currentQuantity: 0,
      };
    case "checklist":
      return {
        method: requirement.method,
        completedItemIds: [],
      };
  }
}

export const QUEST_INSTANCE_STATUSES = [
  "available",
  "in_progress",
  "completed",
  "overdue",
  "expired",
] as const;

export type QuestInstanceStatus = (typeof QUEST_INSTANCE_STATUSES)[number];

export type QuestCompletionState =
  | {
      readonly status: "completed";
      readonly completedAt: string;
    }
  | {
      readonly status: Exclude<QuestInstanceStatus, "completed">;
      readonly completedAt: null;
    };

export type QuestInstance = QuestCompletionState & {
  readonly id: string;
  readonly questId: string;
  readonly progress: QuestProgress;
  readonly createdAt: string;
  readonly deadline: string | null;
};

export function createInitialQuestInstance(
  id: string,
  quest: Quest,
  createdAt: string,
): QuestInstance {
  return {
    id,
    questId: quest.id,
    status: "available",
    progress: createInitialQuestProgress(quest.completion),
    createdAt,
    completedAt: null,
    deadline: quest.deadline,
  };
}

export type QuestRecurrenceState =
  | {
      readonly type: "recurring";
      readonly recurrence: Recurrence;
    }
  | {
      readonly type: Exclude<QuestType, "recurring">;
      readonly recurrence: null;
    };
