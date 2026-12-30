import assert from "node:assert/strict";
import { test } from "node:test";

import { logOperation } from "../../supabase/functions/_shared/diagnostics.ts";

test("backend exports only approved diagnostic fields and values", (t) => {
  const lines = [];

  for (const level of ["info", "warn", "error"]) {
    t.mock.method(console, level, (...args) => lines.push([level, ...args]));
  }

  const payload = {
    email: "player@example.invalid",
    verificationCode: "123456",
    token: "Bearer fake-test-token",
    quest: {
      title: "Private test quest",
    },
  };

  logOperation("health_check", "ok");

  logOperation("authentication", "unauthorized");

  logOperation("gameplay_command", "internal_error", payload);

  logOperation(payload, JSON.stringify(payload));

  logOperation(payload.email, new Error(payload.token));

  const entry = (level, operation, code) => [
    level,
    JSON.stringify({ level, operation, code }),
  ];

  assert.deepEqual(lines, [
    entry("info", "health_check", "ok"),
    entry("warn", "authentication", "unauthorized"),
    entry("error", "gameplay_command", "internal_error"),
    entry("error", "unknown", "internal_error"),
    entry("error", "unknown", "internal_error"),
  ]);
});
