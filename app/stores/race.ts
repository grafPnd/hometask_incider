import { generateHorses, type Horse } from '~/utils/generateHorses'
import { generateRaceSchedule, type RaceRound } from '~/utils/generateRaceSchedule'
import { ROUND_LENGTHS, ROUNDS_COUNT } from '~/constants/race'

const TICK_MS = 50
const BASE_SPEED_METERS = 8
const CONDITION_SPEED_MULTIPLIER = 0.8

let raceTimer: ReturnType<typeof setInterval> | null = null

function stopRaceTimer() {
  if (raceTimer !== null) {
    clearInterval(raceTimer)
    raceTimer = null
  }
}

export type LapResultEntry = {
  horseId: number
  horseName: string
  horseColor: string
  position: number
}

export const useRaceStore = defineStore('race', {
  state: () => ({
    started: false,
    horses: generateHorses() as Horse[],
    schedule: [] as RaceRound[],
    currentRound: 1,
    progress: {} as Record<number, number>,
    finishOrder: [] as number[],
    lapResults: Array.from({ length: ROUNDS_COUNT }, () => []) as LapResultEntry[][],
  }),
  getters: {
    currentRoundDistance(state): number {
      return ROUND_LENGTHS[state.currentRound - 1] ?? 0
    },
    currentRoundHorses(state): Horse[] {
      const round = state.schedule[state.currentRound - 1]
      return round ? round.horses : []
    },
    raceFinished(state): boolean {
      return state.currentRound === ROUNDS_COUNT && state.lapResults[ROUNDS_COUNT - 1]!.length > 0 && !state.started
    },
    finishPosition(state): (horseId: number) => number | null {
      return (horseId: number) => {
        const index = state.finishOrder.indexOf(horseId)
        return index === -1 ? null : index + 1
      }
    },
    completedLapResults(state): { round: number; entries: LapResultEntry[] }[] {
      return state.lapResults.map((entries, index) => ({
        round: index + 1,
        entries,
      }))
    },
  },
  actions: {
    init() {
      stopRaceTimer()
      this.started = false
      this.horses = generateHorses()
      this.schedule = generateRaceSchedule(this.horses)
      this.currentRound = 1
      this.progress = {}
      this.finishOrder = []
      this.lapResults = Array.from({ length: ROUNDS_COUNT }, () => [])
    },
    generate() {
      stopRaceTimer()
      this.started = false
      this.schedule = generateRaceSchedule(this.horses)
      this.currentRound = 1
      this.progress = {}
      this.finishOrder = []
      this.lapResults = Array.from({ length: ROUNDS_COUNT }, () => [])
    },
    dispose() {
      stopRaceTimer()
      this.started = false
    },
    startPause() {
      if (this.raceFinished || this.currentRoundHorses.length === 0) {
        return
      }

      if (this.started) {
        this.started = false
        stopRaceTimer()
        return
      }

      this.started = true
      stopRaceTimer()

      const roundDistance = this.currentRoundDistance
      const roundHorses = this.currentRoundHorses

      raceTimer = setInterval(() => {
        let allFinished = true

        roundHorses.forEach((horse) => {
          const currentProgress = this.progress[horse.id] ?? 0

          if (currentProgress >= roundDistance) {
            return
          }

          allFinished = false

          const nextProgress = Math.min(
            currentProgress + BASE_SPEED_METERS + horse.condition * CONDITION_SPEED_MULTIPLIER,
            roundDistance,
          )

          this.progress[horse.id] = nextProgress

          if (nextProgress >= roundDistance && !this.finishOrder.includes(horse.id)) {
            this.finishOrder.push(horse.id)
            // Record lap result
            const roundIndex = this.currentRound - 1
            const entries = this.lapResults[roundIndex]!
            entries.push({
              horseId: horse.id,
              horseName: horse.name,
              horseColor: horse.color.hex,
              position: entries.length + 1,
            })
          }
        })

        if (allFinished || roundHorses.every((horse) => (this.progress[horse.id] ?? 0) >= roundDistance)) {
          this.started = false
          stopRaceTimer()
          // Advance to next round if not the last
          if (this.currentRound < ROUNDS_COUNT) {
            this.currentRound += 1
            this.progress = {}
            this.finishOrder = []
          }
        }
      }, TICK_MS)
    },
  },
})

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    stopRaceTimer()
  })
}
