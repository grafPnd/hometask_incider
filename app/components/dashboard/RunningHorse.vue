<template>
  <div class="running-horse" :class="{ 'is-running': running }" :style="horseStyle">
    <div class="horse-body" />
    <div class="horse-neck" />
    <div class="horse-head" />
    <div class="horse-ear ear-left" />
    <div class="horse-ear ear-right" />

    <div class="horse-tail" />

    <div class="horse-leg leg-front-1" />
    <div class="horse-leg leg-front-2" />

    <div class="horse-leg leg-back-1" />
    <div class="horse-leg leg-back-2" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { CSSProperties } from 'vue'

const props = withDefaults(
  defineProps<{
    color: string
    running?: boolean
  }>(),
  { running: true },
)

const horseStyle = computed<CSSProperties>(() => ({
  '--horse-color': props.color,
}))
</script>

<style scoped>
.running-horse {
  width: 36px;
  height: 22px;
  position: relative;
  transform-origin: center;
}

.horse-body,
.horse-neck,
.horse-head,
.horse-ear,
.horse-tail,
.horse-leg {
  position: absolute;
  background: var(--horse-color, #333);
  border-radius: 2px;
}

/* body */

.horse-body {
  left: 6px;
  top: 9px;
  width: 18px;
  height: 7px;
  border-radius: 4px;
}

/* neck */

.horse-neck {
  left: 20px;
  top: 7px;
  width: 6px;
  height: 6px;
  transform: rotate(-25deg);
  border-radius: 3px;
}

/* head */

.horse-head {
  left: 25px;
  top: 5px;
  width: 9px;
  height: 4px;
  transform: rotate(25deg);
  border-radius: 3px;
}

/* ears */

.horse-ear {
  width: 2px;
  height: 3px;
}

.ear-left {
  left: 27px;
  top: 2px;
  transform: rotate(-10deg);
}

.ear-right {
  left: 29px;
  top: 2px;
  transform: rotate(10deg);
}

/* tail */

.horse-tail {
  left: 0px;
  top: 9px;
  width: 6px;
  height: 2px;
  transform: rotate(-50deg);
  transform-origin: right center;
}

/* legs */

.horse-leg {
  width: 2px;
  height: 8px;
  top: 14px;
  transform-origin: top center;
}

.leg-front-1 {
  left: 18px;
}
.leg-front-2 {
  left: 22px;
}

.leg-back-1 {
  left: 8px;
}
.leg-back-2 {
  left: 12px;
}

/* animations */

.running-horse.is-running {
  animation: horse-bob 0.32s ease-in-out infinite;
}

.running-horse.is-running .horse-tail {
  animation: tail-swish 0.32s ease-in-out infinite;
}

.running-horse.is-running .leg-front-1 {
  animation: leg-forward 0.25s ease-in-out infinite;
}

.running-horse.is-running .leg-back-1 {
  animation: leg-back 0.25s ease-in-out infinite;
}

.running-horse.is-running .leg-front-2 {
  animation: leg-back 0.25s ease-in-out infinite;
}

.running-horse.is-running .leg-back-2 {
  animation: leg-forward 0.25s ease-in-out infinite;
}

@keyframes horse-bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-1px);
  }
}

@keyframes tail-swish {
  0%,
  100% {
    transform: rotate(20deg);
  }
  50% {
    transform: rotate(-25deg);
  }
}

@keyframes leg-forward {
  0%,
  100% {
    transform: rotate(20deg);
  }
  50% {
    transform: rotate(-25deg);
  }
}

@keyframes leg-back {
  0%,
  100% {
    transform: rotate(-20deg);
  }
  50% {
    transform: rotate(25deg);
  }
}
</style>
