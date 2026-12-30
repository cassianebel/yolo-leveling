import { expect, it } from "@jest/globals";
import type { ErrorEvent } from "@sentry/react-native";

import { sanitizeError } from "@/lib/diagnostics";

const event: ErrorEvent = {
  type: undefined,
  environment: "staging",
  level: "error",

  user: {
    email: "player@example.invalid",
  },

  message: "Verification code 123456",

  request: {
    headers: {
      Authorization: "Bearer fake-token",
    },
  },

  extra: {
    quest: {
      title: "Private quest",
    },
  },

  breadcrumbs: [
    {
      message: "Private activity",
    },
  ],

  exception: {
    values: [
      {
        type: "Private name",
        value: "Raw error",
      },
    ],
  },
};

it("exports only approved error fields", () => {
  expect(sanitizeError(event)).toStrictEqual({
    type: undefined,
    environment: "staging",
    level: "error",
    platform: "javascript",
    exception: {
      values: [
        {
          type: "AppError",
          value: "Mobile application error",
        },
      ],
    },
  });
});

it("drops local events and lower severity messages", () => {
  expect(
    sanitizeError({
      ...event,
      environment: "local",
    }),
  ).toBeNull();

  expect(
    sanitizeError({
      ...event,
      level: "info",
    }),
  ).toBeNull();
});
