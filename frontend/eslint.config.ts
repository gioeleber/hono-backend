import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import reactCompiler from "eslint-plugin-react-compiler";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
  globalIgnores(["dist"]),
  tseslint.configs.recommended,
  {
    languageOptions: {
      sourceType: "module",
      globals: globals.browser,
      parser: tseslint.parser,
    },
  },
  reactHooks.configs.flat.recommended,
  reactRefresh.configs.vite,
  reactCompiler.configs.recommended,
  {
    files: ["**/*.{js,jsx,ts,tsx,mjs,mts}"],
    plugins: {
      react,
    },
    settings: {
      react: {
        version: "19.2",
      },
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      ...reactRefresh.configs.vite.rules,
      ...reactCompiler.configs.recommended.rules,
      "react/react-in-jsx-scope": "off",
    },
  },
]);
