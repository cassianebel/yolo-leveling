import { describe, expect, it } from "vitest";
import { createInitialPlayer } from "./player";
import { createInitialCharacter } from "./character";

describe("Player creation", () => {
  it("creates a player with the provided playerId", () => {
    expect(createInitialPlayer("uniqueId", "Cassia").id).toBe("uniqueId");
  });

  it("uses the provided name for the player's character name", () => {
    expect(createInitialPlayer("uniqueId", "Cassia").character.name).toBe(
      "Cassia",
    );
  });

  it("initializes the player's character correctly", () => {
    expect(createInitialPlayer("uniqueId", "Cassia").character).toEqual(
      createInitialCharacter("Cassia"),
    );
  });

  it("creates independent character objects for individual players", () => {
    const playerOne = createInitialPlayer("uniqueId", "Cassia");
    const playerTwo = createInitialPlayer("anotherId", "Cassia");

    expect(playerOne.character).not.toBe(playerTwo.character);
  });
});
