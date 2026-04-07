<template>
  <button
    class="px-2 py-1 cursor-pointer rounded-xl border border-GenericBorder hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
    :data-testid="testId"
    @click="$emit('click')"
  >
    {{ textToDisplay }}
  </button>
</template>

<script setup lang="ts">
defineProps<{
  textToDisplay: string
  testId?: string
}>()

defineEmits<{
  click: []
}>()
</script>
