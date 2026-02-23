# Vue Stack

An opinionated Vue.js starter template that uses TypeScript, Nuxt, Nuxt UI, Tailwind CSS, and more

## Get startet

```bash [Terminal]
# Replace 'my-vue-stack-app' with your own project name
pnpx giget@latest gh:mello-r/vue-stack my-vue-stack-app
```

## Stack

Based on the [Nuxt UI Template Portfolio](https://github.com/nuxt-ui-templates/portfolio)

- [Vue.js](https://vuejs.org/) - Progressive JavaScript Framework
- [TypeScript](https://www.typescriptlang.org/) - Static typing
- [Nuxt](https://nuxt.com/) - Fullstack framework
- [Nuxt UI](https://ui.nuxt.com/) - Component Library
- [tailwindcss](https://tailwindcss.com/) - CSS framework
- [Pinia](https://pinia.vuejs.org/) - Global Store
- [Pinia Colada](https://pinia-colada.esm.dev/) - Data fetching layer
- [VueUse](https://vueuse.org/) - Composition Utilities
- [es-toolkit](https://es-toolkit.dev/) - Utility library
- [Motion](https://motion.dev/) - Animation library
- [Eslint](https://eslint.org/) with [Antfu Config](https://github.com/antfu/eslint-config), [Nuxt Config](https://eslint.nuxt.com/) and [better-tailwindcss](https://github.com/schoero/eslint-plugin-better-tailwindcss) - Linting
- Recommended VS Code Plugins

## Shell Autocompletion

To get auto completion for pnpm and nuxt cli on zsh:

```bash
npm install -g @bomb.sh/tab
tab pnpm zsh > ~/.pnpm-completion.zsh && echo 'source ~/.pnpm-completion.zsh' >> ~/.zshrc
```

More infos on the [bombshell repo](https://github.com/bombshell-dev/tab?tab=readme-ov-file#package-manager-completions).

## Setup

1. Install dependencies `pnpm install`
2. Search for `TODO:` in the code base and setup the different places
3. Update the `README.md`
4. Start developing

## Development Server

Start the development server on `http://localhost:3000`:

```bash
pnpm dev
```

## Production

Build the application for production:

```bash
pnpm build
```

Locally preview production build:

```bash
pnpm preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## TODO

- Vitest with Browser tests

## License

[MIT](./LICENSE) License © 2026-PRESENT [mello-r](https://github.com/mello-r)
