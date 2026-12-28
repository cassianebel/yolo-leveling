import { describe, expect, it } from "vitest";

import { GAME_ENGINE_RULE_VERSION } from "./index";

describe("game engine package", () => {
  it("exposes a rule version", () => {
    expect(GAME_ENGINE_RULE_VERSION).toBe("0.1.0");
  });
});
