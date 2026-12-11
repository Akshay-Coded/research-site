// The Keystatic editor saves to files on this computer, so it only runs
// during local development (`npm run dev`). A production build serves no
// editor and no save endpoint. To edit a deployed site from anywhere,
// switch keystatic.config.ts to GitHub storage and relax this check.
export const editorEnabled = process.env.NODE_ENV === "development";
