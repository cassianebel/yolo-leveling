type Operation = "health_check" | "authentication" | "gameplay_command";

type Outcome = "ok" | "invalid_request" | "unauthorized" | "internal_error";

export function logOperation(operation: Operation, outcome: Outcome): void {
  const safeOperation =
    operation === "health_check" ||
    operation === "authentication" ||
    operation === "gameplay_command"
      ? operation
      : "unknown";

  const code =
    outcome === "ok" ||
    outcome === "invalid_request" ||
    outcome === "unauthorized"
      ? outcome
      : "internal_error";

  const level =
    code === "ok" ? "info" : code === "internal_error" ? "error" : "warn";

  const line = JSON.stringify({
    level,
    operation: safeOperation,
    code,
  });

  console[level](line);
}
