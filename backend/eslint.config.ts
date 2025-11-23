import honoConfig from "@hono/eslint-config";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

// Impostazioni aggiuntive (opzionali)
const customConfig = {
  // Specifica i file a cui applicare questa configurazione
  files: ["**/*.{js,jsx,ts,tsx,mjs,mts}"],
  // Imposta le opzioni della lingua (es. per il runtime)
  languageOptions: {
    // Opzionale: Imposta il parser su typescript-eslint
    // tseslint.parser in tseslint v7+ include tutte le configurazioni necessarie.
    parser: tseslint.parser,
    parserOptions: {
      // ESSENZIALE per il linting basato sui tipi in un progetto TypeScript
      // Assicurati che il percorso al tuo tsconfig.json sia corretto
      project: ["./tsconfig.json"],
    },
  },
  // Regole personalizzate o override
  rules: {
    // Esempio: Disabilita una regola o cambia il suo livello
    // '@typescript-eslint/explicit-function-return-type': 'off',
  },
};

// Esporta la configurazione
export default defineConfig([honoConfig, customConfig]);
