import js from "@eslint/js";
import tseslint from "typescript-eslint";

// The clipper panel is plain browser JavaScript served as is.
const browserGlobals = Object.fromEntries(
  [
    "window", "document", "history", "location", "fetch", "confirm", "Image", "EventSource", "structuredClone",
    "setTimeout", "clearTimeout", "setInterval", "clearInterval", "requestAnimationFrame", "cancelAnimationFrame",
    "ResizeObserver", "FileReader", "Event", "matchMedia", "performance",
  ].map((name) => [name, "readonly"]),
);

export default tseslint.config(
  { ignores: ["**/dist/**", "**/out/**", "tools/**", "eslint.config.mjs"] },
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    files: ["clipper/panel/**/*.js"],
    languageOptions: { globals: browserGlobals },
  },
);
