<template>
  <div class="flex flex-col lg:flex-row h-full min-h-0 overflow-hidden gap-2 lg:gap-4">
    <!-- Mobile tab navigation -->
    <div class="flex lg:hidden border-b border-GenericBorder shrink-0">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        class="flex-1 px-2 py-1.5 text-xs font-medium transition-colors"
        :class="
          activeTab === tab.key
            ? 'bg-PrimaryBack text-MainText border-b-2 border-MainText'
            : 'bg-SecondaryBack text-MainText/60'
        "
        @click="activeTab = tab.key"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- Desktop: all visible. Mobile: only active tab -->
    <HorseList :class="{ 'hidden lg:flex': activeTab !== 'horses' }" />
    <Stadium :class="{ 'hidden lg:flex': activeTab !== 'stadium' }" />
    <Stats :class="{ 'hidden lg:flex': activeTab !== 'stats' }" />
  </div>
</template>

<script setup lang="ts">
import HorseList from '@components/dashboard/HorseList.vue'
import Stadium from '@components/dashboard/Stadium.vue'
import Stats from '@components/dashboard/Stats.vue'

const tabs = computed(() => [
  { key: 'horses' as const, label: $t('horsesList.title') },
  { key: 'stadium' as const, label: $t('stadium.title') },
  { key: 'stats' as const, label: $t('programListing.title') + ' / ' + $t('resultsListing.title') },
])

const activeTab = ref<'horses' | 'stadium' | 'stats'>('stadium')
</script>
