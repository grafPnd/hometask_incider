<template>
  <button
    class="p-1 cursor-pointer rounded-full hover:text-gray-200 dark:hover:text-gray-100 transition-colors"
    aria-label="Toggle dark mode"
    @click="toggle"
  >
    <ClientOnly>
      <Icon v-if="colorMode.value === 'dark'" name="lucide:sun" class="text-2xl" />
      <Icon v-else name="lucide:moon" class="text-2xl" />
      <template #fallback>
        <Icon name="lucide:moon" class="text-2xl" />
      </template>
    </ClientOnly>
  </button>
</template>

<script setup lang="ts">
const colorMode = useColorMode()

function toggle() {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>
