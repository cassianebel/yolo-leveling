const profile = process.env.EAS_BUILD_PROFILE;
const env = process.env.EXPO_PUBLIC_APP_ENV;
const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (["development", "development-simulator"].includes(profile)) {
  if ([env, url, key].some((value) => value !== undefined)) {
    throw new Error("Development builds should get settings from Metro.");
  }
} else {
  const preview = ["preview", "preview-simulator"].includes(profile);

  if (!preview && profile !== "production") {
    throw new Error("Unknown or missing EAS build profile.");
  }

  const expectedEnv = preview ? "staging" : "production";

  const expectedUrl = preview
    ? "https://ucouwhmwlovvnybuofur.supabase.co"
    : "https://czrsihrgrxlcvzzqvhxl.supabase.co";

  if (env !== expectedEnv || url !== expectedUrl) {
    throw new Error(`Expected ${expectedEnv} settings for ${profile}.`);
  }

  if (!key?.startsWith("sb_publishable_")) {
    throw new Error("Missing or invalid publishable key.");
  }
}

console.log(`Environment check passed for ${profile}.`);
