import type { ErrorEvent } from "@sentry/react-native";

export function sanitizeError(event: ErrorEvent): ErrorEvent | null {
  const { environment, level } = event;

  if (environment !== "staging" && environment !== "production") {
    return null;
  }

  if (level !== "error" && level !== "fatal") {
    return null;
  }

  const name = event.exception?.values?.[0]?.type;

  const category =
    name === "TypeError" || name === "ReferenceError" || name === "RangeError"
      ? name
      : "AppError";

  return {
    type: undefined,
    environment,
    level,
    platform: "javascript",
    exception: {
      values: [
        {
          type: category,
          value: "Mobile application error",
        },
      ],
    },
  };
}
