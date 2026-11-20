import js from "@eslint/js";

const browser = { document: "readonly", window: "readonly", localStorage: "readonly", FileReader: "readonly", FormData: "readonly", Image: "readonly", location: "readonly", confirm: "readonly", URL: "readonly", URLSearchParams: "readonly", setInterval: "readonly", setTimeout: "readonly", clearInterval: "readonly", Date: "readonly" };

export default [
  { ignores: ["node_modules", ".wrangler", "dist"] },
  js.configs.recommended,
  { files: ["public/js/**/*.js"], languageOptions: { sourceType: "module", globals: browser } },
  { files: ["tests/**/*.js", "*.js"], languageOptions: { sourceType: "module" } },
];
