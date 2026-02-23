// @ts-check
import antfu from '@antfu/eslint-config'
import tailwindcss from 'eslint-plugin-better-tailwindcss'
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  antfu({
    lessOpinionated: true,
    vue: true,
    formatters: true,
    pnpm: true,
    typescript: {
      tsconfigPath: './tsconfig.json',
      overrides: {
        'ts/consistent-type-definitions': ['error', 'type'],
      },
    },
  }),
  {
    extends: [
      tailwindcss.configs.recommended,
    ],
    rules: {
      'better-tailwindcss/enforce-consistent-line-wrapping': ['warn', { printWidth: 120 }],
    },
    settings: {
      'better-tailwindcss': {
        entryPoint: 'app/assets/css/main.css',
      },
    },
    files: ['**/*.vue'],
  },
)
