import js from "@eslint/js";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import reactCompiler from "eslint-plugin-react-compiler";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

const jsFiles = ["**/*.{js,jsx,ts,tsx,mts,mjs}"];

export default defineConfig([
  globalIgnores(["dist/*", "node/modules/*"]),
  tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  reactRefresh.configs.vite,
  reactCompiler.configs.recommended,
  {
    files: jsFiles,
    ...react.configs.flat.recommended,
    settings: { react: { version: "19.2" } },
    languageOptions: {
      ...react.configs.flat.recommended.languageOptions,
      globals: globals.browser,
    },
  },
  {
    files: jsFiles,
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.browser },
    rules: {
      "react/react-in-jsx-scope": "off",
    },
  },
]);
