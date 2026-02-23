<template>
  <!-- TODO: Start developing here -->
  <div>
    <UPageHero
      title="Vue Stack"
      description="An opinionated Vue.js starter template that uses TypeScript, Nuxt, Nuxt UI, Tailwind CSS, and more"
      :links="[{
        label: 'Get started',
        to: 'https://github.com/mello-r/vue-stack/blob/main/README.md',
        target: '_blank',
        trailingIcon: 'i-lucide-arrow-right',
        size: 'xl',
      }, {
        label: 'Use this template',
        to: 'https://github.com/mello-r/vue-stack',
        target: '_blank',
        icon: 'i-simple-icons-github',
        size: 'xl',
        color: 'neutral',
        variant: 'subtle',
      }]"
    />
  </div>
</template>
