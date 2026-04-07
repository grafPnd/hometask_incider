<template>
  <div class="flex flex-row items-center gap-2">
    <HeaderRaceControl :text-to-display="$t('header.controls.generate')" test-id="btn-generate" @click="generate" />
    <HeaderRaceControl :text-to-display="startPauseTitle" test-id="btn-start-pause" @click="startPause" />
    <HeaderThemeToggler />
  </div>
</template>

<script setup lang="ts">
const raceStore = useRaceStore()

onUnmounted(() => {
  raceStore.dispose()
})

if (raceStore.schedule.length === 0) {
  raceStore.init()
}

const generate = () => {
  raceStore.generate()
}

const startPause = () => {
  raceStore.startPause()
}

const startPauseTitle = computed(() => (raceStore.started ? $t('header.controls.pause') : $t('header.controls.start')))
</script>
