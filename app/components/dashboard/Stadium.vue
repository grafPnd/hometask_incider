<template>
  <div class="flex-1 h-full min-h-0 overflow-hidden flex flex-col">
    <div class="flex w-full pl-2 bg-PrimaryBack gap-2">
      <span>{{ $t('stadium.title') }}</span>
      <span v-if="!raceFinished" class="text-xs self-center opacity-70">
        {{ $t('stadium.round', { number: currentRound }) }} · {{ currentRoundDistance }}m
      </span>
      <span v-else class="text-xs self-center opacity-70">
        {{ $t('stadium.finish') }}
      </span>
    </div>

    <div class="flex-1 min-h-0 overflow-auto scroll-thin text-sm">
      <template v-if="!raceFinished">
        <div
          class="grid grid-cols-[40px_minmax(0,1fr)_40px] sm:grid-cols-[64px_minmax(0,1fr)_64px] items-stretch sticky top-0 z-10 bg-SecondaryBack"
        >
          <div class="border border-GenericBorder pl-1 flex items-center">{{ $t('stadium.start') }}</div>
          <div class="border-y border-GenericBorder pl-1 flex items-center" />
          <div class="border border-GenericBorder pl-1 pr-1 flex items-center justify-end">
            {{ $t('stadium.finish') }}
          </div>
        </div>

        <template v-for="(horse, index) in currentRoundHorses" :key="horse.id">
          <div class="grid grid-cols-[40px_minmax(0,1fr)_40px] sm:grid-cols-[64px_minmax(0,1fr)_64px] items-stretch">
            <div class="border border-GenericBorder border-r-DarkGreen flex items-center justify-center">
              <span class="inline-block rotate-270">{{ index + 1 }}</span>
            </div>

            <div class="relative h-10 border-y border-GenericBorder ml-[-25px]">
              <div
                class="absolute inset-0 transition-transform duration-[50ms] ease-linear will-change-transform"
                :style="horseStyle(horse.id)"
              >
                <DashboardRunningHorse
                  class="absolute left-0 top-1/2 -translate-y-1/2"
                  :color="horse.color.hex"
                  :running="started && !isFinished(horse.id)"
                />
              </div>
            </div>

            <div class="border border-GenericBorder border-l-DarkRed pl-1 pr-1 flex items-center justify-center">
              <template v-if="isFinished(horse.id)">
                <span class="font-bold text-xs rotate-270">{{ finishPosition(horse.id) }}</span>
              </template>
            </div>
          </div>
        </template>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
const raceStore = useRaceStore()
const { progress, started, currentRound } = storeToRefs(raceStore)
const currentRoundHorses = computed(() => raceStore.currentRoundHorses)
const currentRoundDistance = computed(() => raceStore.currentRoundDistance)
const raceFinished = computed(() => raceStore.raceFinished)
const finishPosition = computed(() => raceStore.finishPosition)

function isFinished(horseId: number) {
  return (progress.value[horseId] ?? 0) >= currentRoundDistance.value
}

function horseStyle(horseId: number) {
  const distance = currentRoundDistance.value
  if (distance <= 0) {
    return { transform: 'translateX(0%)' }
  }

  const currentProgress = progress.value[horseId] ?? 0
  const percent = Math.min((currentProgress / distance) * 100, 100)

  return {
    transform: `translateX(${percent}%)`,
  }
}
</script>
