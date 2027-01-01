import {
  type AttributeProgressMap,
  createInitialAttributes,
} from "./attributes";
import type { CharacterRank } from "./rank";

export interface CharacterProgress {
  readonly level: number;
  readonly accumulatedXp: number;
  readonly rank: CharacterRank;
  readonly campaignsCompletedAtCurrentRank: number;
}

export function createInitialCharacterProgress(): CharacterProgress {
  return {
    level: 1,
    accumulatedXp: 0,
    rank: "awakened",
    campaignsCompletedAtCurrentRank: 0,
  };
}

export interface CharacterState {
  readonly name: string;
  readonly progress: CharacterProgress;
  readonly attributes: AttributeProgressMap;
}

export function createInitialCharacter(name: string): CharacterState {
  return {
    name,
    progress: createInitialCharacterProgress(),
    attributes: createInitialAttributes(),
  };
}
