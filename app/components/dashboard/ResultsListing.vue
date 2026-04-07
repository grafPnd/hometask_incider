<template>
  <div class="w-full lg:w-[200px] h-full min-h-0 flex flex-col overflow-hidden" data-testid="results-listing">
    <div class="flex w-full pl-2 bg-PrimaryBack">
      {{ $t('resultsListing.title') }}
    </div>
    <div class="flex-1 min-h-0 overflow-auto scroll-thin text-sm">
      <div class="flex flex-col gap-2">
        <div v-for="round in rounds" :key="round.round" class="flex flex-col">
          <template v-if="round.entries.length">
            <div class="border border-GenericBorder pl-1 bg-SecondaryBack">
              {{ $t('programListing.lap', { number: round.round }) }}
            </div>
            <div class="grid grid-cols-[1fr_2fr] w-full bg-SecondaryBack">
              <div class="border border-GenericBorder pl-1">{{ $t('programListing.position') }}</div>
              <div class="border border-GenericBorder pl-1">{{ $t('programListing.name') }}</div>
            </div>
            <template v-for="entry in round.entries" :key="`${round.round}-${entry.horseId}`">
              <div class="grid grid-cols-[1fr_2fr] w-full">
                <div class="border border-GenericBorder pl-1">{{ entry.position }}</div>
                <div class="border border-GenericBorder pl-1">{{ entry.horseName }}</div>
              </div>
            </template>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const raceStore = useRaceStore()

const rounds = computed(() => raceStore.completedLapResults)
</script>
