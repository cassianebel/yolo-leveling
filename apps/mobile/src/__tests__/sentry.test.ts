import { afterEach, expect, it, jest } from "@jest/globals";
import type { ReactNativeOptions } from "@sentry/react-native";

afterEach(() => {
  jest.restoreAllMocks();
});

function start(os = "ios", env = "staging", dev = false, dsn = "fake") {
  const init = jest.fn<(options: ReactNativeOptions) => void>();

  jest.replaceProperty(process, "env", {
    ...process.env,
    EXPO_PUBLIC_APP_ENV: env,
    EXPO_PUBLIC_SENTRY_DSN: dsn,
  });

  const runtime = globalThis as typeof globalThis & {
    __DEV__: boolean;
  };

  jest.replaceProperty(runtime, "__DEV__", dev);

  jest.isolateModules(() => {
    jest.doMock("react-native", () => ({
      Platform: { OS: os },
    }));

    jest.doMock("@sentry/react-native", () => ({
      init,
      reactNativeErrorHandlersIntegration: () => ({
        name: "test-handler",
      }),
    }));

    jest.requireActual("../lib/sentry");
  });

  return init;
}

it("skips development, local, web and missing DSNs", () => {
  expect(start("ios", "staging", true)).not.toHaveBeenCalled();
  expect(start("android", "local")).not.toHaveBeenCalled();
  expect(start("ios", "production", true)).not.toHaveBeenCalled();
  expect(start("ios", "unknown")).not.toHaveBeenCalled();
  expect(start("web")).not.toHaveBeenCalled();
  expect(start("ios", "staging", false, "")).not.toHaveBeenCalled();
});

it.each([
  ["ios", "staging"],
  ["android", "staging"],
  ["ios", "production"],
  ["android", "production"],
])("limits %s diagnostics in %s", (os, environment) => {
  const init = start(os, environment);

  const other = environment === "staging" ? "production" : "staging";

  expect(init).toHaveBeenCalledTimes(1);

  const options = init.mock.calls[0]![0];

  expect(options).toMatchObject({
    dsn: "fake",
    environment,
    integrations: [{ name: "test-handler" }],
    enableNative: false,
    enableNativeCrashHandling: false,
    defaultIntegrations: false,
    sendDefaultPii: false,
    sendClientReports: false,
    enableAutoSessionTracking: false,
    enableAutoPerformanceTracing: false,
    enableLogs: false,
    maxBreadcrumbs: 0,
  });

  const filter = options.beforeSend!;

  const event = {
    type: undefined,
    environment,
    level: "fatal" as const,
    message: "Private test message",
  };

  const attachment = {
    filename: "private.txt",
    data: "private",
  };

  expect(filter(event, { attachments: [attachment] })).toBeNull();

  expect(filter({ ...event, environment: other }, {})).toBeNull();

  expect(filter(event, {})).toStrictEqual({
    type: undefined,
    environment,
    level: "fatal",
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

it("trims surrounding whitespace and skips blank DSNs", () => {
  const init = start("ios", "staging", false, " fake ");

  expect(init).toHaveBeenCalledWith(expect.objectContaining({ dsn: "fake" }));

  expect(start("ios", "staging", false, "   ")).not.toHaveBeenCalled();
});
