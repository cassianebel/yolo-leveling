import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";

test("local Supabase accepts a publishable key and lists visible buckets", async () => {
  const status = JSON.parse(
    execFileSync("supabase", ["status", "-o", "json"], {
      encoding: "utf8",
    }),
  );

  const localUrl = "http://127.0.0.1:54321";

  assert.equal(status.API_URL, localUrl);
  assert.ok(status.PUBLISHABLE_KEY?.startsWith("sb_publishable_"));

  const response = await fetch(`${localUrl}/storage/v1/bucket`, {
    headers: {
      apikey: status.PUBLISHABLE_KEY,
    },
    redirect: "error",
    signal: AbortSignal.timeout(5000),
  });

  assert.equal(response.status, 200);
  assert.ok(Array.isArray(await response.json()));
});
