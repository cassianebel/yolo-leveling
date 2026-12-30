import * as Sentry from "@sentry/react-native";
import { Platform } from "react-native";

import { sanitizeError } from "./diagnostics";

const environment = process.env.EXPO_PUBLIC_APP_ENV;
const dsn = process.env.EXPO_PUBLIC_SENTRY_DSN?.trim();

if (
  !__DEV__ &&
  (Platform.OS === "ios" || Platform.OS === "android") &&
  (environment === "staging" || environment === "production") &&
  dsn
) {
  Sentry.init({
    dsn,
    environment,

    enableNative: false,
    enableNativeCrashHandling: false,

    defaultIntegrations: false,
    integrations: [Sentry.reactNativeErrorHandlersIntegration()],

    sendDefaultPii: false,
    sendClientReports: false,
    enableAutoSessionTracking: false,
    enableAutoPerformanceTracing: false,
    enableLogs: false,
    maxBreadcrumbs: 0,

    beforeSend(event, hint) {
      if (hint.attachments?.length || event.environment !== environment) {
        return null;
      }

      return sanitizeError(event);
    },
  });
}
