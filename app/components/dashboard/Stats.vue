<template>
  <div class="flex flex-col sm:flex-row h-full min-h-0 overflow-hidden">
    <ProgramListing />
    <ResultsListing />
  </div>
</template>

<script setup lang="ts">
import ProgramListing from '@components/dashboard/ProgramListing.vue'
import ResultsListing from '@components/dashboard/ResultsListing.vue'
</script>
