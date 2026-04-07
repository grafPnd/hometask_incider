<template>
  <div class="w-full lg:w-[200px] h-full min-h-0 flex flex-col overflow-hidden">
    <div class="flex w-full pl-2 bg-PrimaryBack">
      {{ $t('programListing.title') }}
    </div>
    <div class="flex-1 min-h-0 overflow-auto scroll-thin text-sm">
      <div class="flex flex-col gap-2">
        <div v-for="round in rounds" :key="round.round" class="flex flex-col">
          <template v-if="round.horses.length">
            <div class="border border-GenericBorder pl-1 bg-SecondaryBack">
              {{ $t('programListing.lap', { number: round.round }) }}
            </div>
            <div class="grid grid-cols-[1fr_2fr] w-full bg-SecondaryBack">
              <div class="border border-GenericBorder pl-1">{{ $t('programListing.position') }}</div>
              <div class="border border-GenericBorder pl-1">{{ $t('programListing.name') }}</div>
            </div>
            <template v-for="horse in round.horses" :key="`${round.round}-${horse.id}`">
              <div class="grid grid-cols-[1fr_2fr] w-full">
                <div class="border border-GenericBorder pl-1">{{ horse.position }}</div>
                <div class="border border-GenericBorder pl-1">{{ horse.name }}</div>
              </div>
            </template>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { RaceRound } from '~/utils/generateRaceSchedule'

const raceStore = useRaceStore()
const { schedule } = storeToRefs(raceStore)

const rounds = computed<RaceRound[]>(() => {
  if (schedule.value.length > 0) {
    return schedule.value
  }

  return Array.from({ length: 6 }, (_, index) => ({
    round: index + 1,
    horses: [],
  }))
})
</script>
