import { createClient } from "@supabase/supabase-js";

const appEnv = process.env.EXPO_PUBLIC_APP_ENV;
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabasePublishableKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!appEnv || !supabaseUrl || !supabasePublishableKey) {
  throw new Error("Missing Supabase environment variables.");
}

if (!["local", "staging", "production"].includes(appEnv)) {
  throw new Error("Invalid application environment.");
}

if (!supabasePublishableKey.startsWith("sb_publishable_")) {
  throw new Error("Expected a Supabase publishable key.");
}

if (__DEV__ && appEnv === "production") {
  throw new Error("Development builds cannot use production.");
}

if (
  appEnv === "staging" &&
  supabaseUrl !== "https://ucouwhmwlovvnybuofur.supabase.co"
) {
  throw new Error("Staging Supabase URL mismatch.");
}

if (appEnv === "local" && !supabaseUrl.startsWith("http://")) {
  throw new Error("Expected a local Supabase URL.");
}

if (appEnv === "production" && !supabaseUrl.startsWith("https://")) {
  throw new Error("Production requires HTTPS.");
}

export const supabase = createClient(supabaseUrl, supabasePublishableKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: false,
    detectSessionInUrl: false,
  },
});
