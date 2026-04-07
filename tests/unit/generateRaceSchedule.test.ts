import { describe, it, expect } from 'vitest'
import { generateRaceSchedule } from '~/utils/generateRaceSchedule'
import { generateHorses } from '~/utils/generateHorses'
import { ROUNDS_COUNT } from '~/constants/race'

describe('generateRaceSchedule', () => {
  it('generates correct number of rounds', () => {
    const horses = generateHorses()
    const schedule = generateRaceSchedule(horses)
    expect(schedule).toHaveLength(ROUNDS_COUNT)
  })

  it('assigns round numbers from 1 to ROUNDS_COUNT', () => {
    const horses = generateHorses()
    const schedule = generateRaceSchedule(horses)
    const roundNumbers = schedule.map((r) => r.round)
    expect(roundNumbers).toEqual(Array.from({ length: ROUNDS_COUNT }, (_, i) => i + 1))
  })

  it('assigns 10 horses per round', () => {
    const horses = generateHorses()
    const schedule = generateRaceSchedule(horses)
    for (const round of schedule) {
      expect(round.horses).toHaveLength(10)
    }
  })

  it('assigns positions 1 through 10 to horses in each round', () => {
    const horses = generateHorses()
    const schedule = generateRaceSchedule(horses)
    for (const round of schedule) {
      const positions = round.horses.map((h) => h.position)
      expect(positions).toEqual(Array.from({ length: 10 }, (_, i) => i + 1))
    }
  })

  it('only includes horses from the provided list', () => {
    const horses = generateHorses()
    const horseIds = new Set(horses.map((h) => h.id))
    const schedule = generateRaceSchedule(horses)
    for (const round of schedule) {
      for (const horse of round.horses) {
        expect(horseIds.has(horse.id)).toBe(true)
      }
    }
  })
})
