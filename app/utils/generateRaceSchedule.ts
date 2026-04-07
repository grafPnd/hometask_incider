import type { Horse } from '~/utils/generateHorses'
import { ROUNDS_COUNT } from '~/constants/race'
import { shuffleArray } from '~/utils/shuffleArray'

export type RaceRoundHorse = Horse & {
  position: number
}

export type RaceRound = {
  round: number
  horses: RaceRoundHorse[]
}

const HORSES_PER_ROUND = 10

export function generateRaceSchedule(horses: Horse[]): RaceRound[] {
  return Array.from({ length: ROUNDS_COUNT }, (_, index) => ({
    round: index + 1,
    horses: shuffleArray(horses)
      .slice(0, HORSES_PER_ROUND)
      .map((horse, horseIndex) => ({
        ...horse,
        position: horseIndex + 1,
      })),
  }))
}
