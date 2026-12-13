const eslint = require("@eslint/js");
const tseslint = require("typescript-eslint");
const figmaPlugin = require("@figma/eslint-plugin-figma-plugins");

module.exports = tseslint.config(
  {
    ignores: ["code.js", "dist", "eslint.config.js"],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: __dirname,
      },
    },
  },
  figmaPlugin.flatConfigs.recommended,
  {
    rules: {
      // The plugin uses `var` deliberately for hoisted builder functions.
      "no-var": "off",
      // Imported token bundles and snapshots are untyped JSON.
      "@typescript-eslint/no-explicit-any": "off",
      // The Figma typings are loaded through a path reference on purpose.
      "@typescript-eslint/triple-slash-reference": [
        "error",
        { lib: "always", path: "always", types: "prefer-import" },
      ],
      // Allow underscore-prefixed unused variables and `catch (e)` guards.
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrors: "none",
        },
      ],
    },
  },
);
