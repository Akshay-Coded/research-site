// Where the Keystatic editor saves.
//
// - `npm run dev`: local mode. Edits are written straight to content/ on
//   this computer; commit and push them yourself.
// - Production (Vercel): GitHub mode. Edits become commits to
//   Akshay-Coded/research-site, and each commit redeploys the site. You sign
//   in with GitHub, and only accounts with write access to the repo can save.
// - `npm run dev:github`: GitHub mode on this computer. Use it once to
//   create the GitHub App (Keystatic writes its keys to .env), and to test.
//
// The editor stays off in production until the GitHub App's keys are set,
// so a deploy without them serves the site with /keystatic returning 404.

const dev = process.env.NODE_ENV === "development";

const githubKeysSet = Boolean(
  process.env.KEYSTATIC_GITHUB_CLIENT_ID && process.env.KEYSTATIC_GITHUB_CLIENT_SECRET && process.env.KEYSTATIC_SECRET,
);

export const editorEnabled = dev || githubKeysSet;
