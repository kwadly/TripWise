const FRIENDLY: [RegExp, string][] = [
  [/network request failed|failed to fetch|fetch failed|load failed/i, "No internet connection. Check your connection and try again."],
  [/invalid login credentials/i, "Wrong email or password."],
  [/user already registered/i, "An account with this email already exists."],
  [/email not confirmed/i, "Confirm your email first, then log in."],
  [/rate limit/i, "Too many attempts. Wait a minute and try again."],
  [/duplicate key/i, "That's already saved."],
  [/jwt|not authenticated|auth session missing/i, "Your session expired. Log in again."],
  [/multiple \(or no\) rows returned/i, "We couldn't find that. It may have been deleted."],
  [/google maps key is not configured/i, "Maps search isn't set up yet. Add the Google key to the .env file."],
];

export function errorMessage(error: unknown) {
  const raw =
    error instanceof Error ? error.message : typeof error === "string" ? error : (error as { message?: string })?.message;
  if (!raw) return "Something went wrong. Please try again.";
  return FRIENDLY.find(([pattern]) => pattern.test(raw))?.[1] ?? raw;
}
