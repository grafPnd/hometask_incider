<template>
  <div class="w-full lg:w-[350px] h-full min-h-0 flex flex-col overflow-hidden">
    <div class="flex w-full pl-2 bg-PrimaryBack">{{ $t('horsesList.title') }} ( {{ horses.length }} )</div>
    <div class="flex-1 min-h-0 overflow-y-auto scroll-thin text-sm">
      <div class="grid grid-cols-[2fr_1fr_1fr] w-full sticky top-0 z-10 bg-SecondaryBack">
        <div class="border border-GenericBorder pl-1">{{ $t('horsesList.name') }}</div>
        <div class="border border-GenericBorder pl-1">{{ $t('horsesList.condition') }}</div>
        <div class="border border-GenericBorder pl-1">{{ $t('horsesList.color') }}</div>
      </div>
      <template v-for="horse in horses" :key="horse.id">
        <div class="grid grid-cols-[2fr_1fr_1fr] w-full">
          <div class="border border-GenericBorder pl-1">{{ horse.name }}</div>
          <div class="border border-GenericBorder pl-1">{{ horse.condition }}</div>
          <div class="border border-GenericBorder pl-1 flex items-center gap-1">
            <div class="w-2 h-2 rounded-full border border-black" :style="{ backgroundColor: horse.color.hex }" />
            {{ horse.color.name }}
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
const raceStore = useRaceStore()
const { horses } = storeToRefs(raceStore)
</script>
