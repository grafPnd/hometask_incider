<template>
  <div class="h-screen overflow-hidden bg-MainBody transition-colors duration-300 flex flex-col gap-2 px-2">
    <Header />
    <Dashboard class="flex-1 min-h-0" />
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Horse Racing',
  meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1, maximum-scale=1' }],
})
</script>
