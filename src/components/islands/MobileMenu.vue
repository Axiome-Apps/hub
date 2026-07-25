<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)

const links = [
  { href: '/apps', label: 'Apps' },
  { href: '/docs', label: 'Docs' },
  { href: '/contribute', label: 'Contribuer' },
  { href: '/beta', label: 'Devenir beta-testeur' },
]
</script>

<template>
  <div class="sm:hidden">
    <button
      @click="open = !open"
      class="inline-flex items-center justify-center p-2 rounded-md text-text hover:bg-secondary/10"
      aria-label="Menu mobile"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path v-if="!open" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>
    <div v-if="open" class="absolute top-16 left-0 right-0 bg-background border-b border-secondary/20 shadow-lg z-50">
      <div class="px-4 py-3 space-y-2">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="block px-3 py-2 rounded-md text-text hover:bg-secondary/10 text-sm font-medium"
        >
          {{ link.label }}
        </a>
      </div>
    </div>
  </div>
</template>
