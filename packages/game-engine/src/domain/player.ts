import { type CharacterState, createInitialCharacter } from "./character";

export interface PlayerState {
  readonly id: string;
  readonly character: CharacterState;
}

export function createInitialPlayer(
  playerId: string,
  characterName: string,
): PlayerState {
  return {
    id: playerId,
    character: createInitialCharacter(characterName),
  };
}
