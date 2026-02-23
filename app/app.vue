<script setup>
useHead({
  meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
  link: [{ rel: 'icon', href: '/favicon.ico' }],
  htmlAttrs: { lang: 'en' },
})

// TODO: Add page title and description
const title = 'Vue Stack'
const description = 'An opinionated Vue.js starter template that uses TypeScript, Nuxt, Nuxt UI, Tailwind CSS, and more'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  // TODO: Add open graph images
  ogImage: 'https://ui.nuxt.com/assets/templates/nuxt/starter-light.png',
  twitterImage: 'https://ui.nuxt.com/assets/templates/nuxt/starter-light.png',
  twitterCard: 'summary_large_image',
})

const appConfig = useAppConfig()
</script>

<template>
  <UApp>
    <div class="flex min-h-screen flex-col">
      <UHeader>
        <template #left>
          <NuxtLink to="/">
            <AppLogo class="h-6 w-auto shrink-0" />
          </NuxtLink>
        </template>

        <template #right>
          <ColorModeButton />
        </template>
      </UHeader>

      <main class="flex-1">
        <NuxtPage />
      </main>

      <USeparator />

      <UFooter>
        <template #left>
          <p class="text-sm text-muted">
            © {{ new Date().getFullYear() }} {{ appConfig.owner }}. All rights reserved.
          </p>
        </template>

        <template #right>
          <UButton
            :to="appConfig.githubRepo"
            target="_blank"
            icon="i-simple-icons-github"
            aria-label="GitHub"
            color="neutral"
            variant="ghost"
          />
        </template>
      </UFooter>
    </div>
  </UApp>
</template>
