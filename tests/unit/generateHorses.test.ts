import { describe, it, expect } from 'vitest'
import { generateHorses } from '~/utils/generateHorses'

describe('generateHorses', () => {
  it('generates exactly 20 horses', () => {
    const horses = generateHorses()
    expect(horses).toHaveLength(20)
  })

  it('assigns unique ids starting from 1', () => {
    const horses = generateHorses()
    const ids = horses.map((h) => h.id)
    expect(ids).toEqual(Array.from({ length: 20 }, (_, i) => i + 1))
  })

  it('assigns a condition between 1 and 100', () => {
    const horses = generateHorses()
    for (const horse of horses) {
      expect(horse.condition).toBeGreaterThanOrEqual(1)
      expect(horse.condition).toBeLessThanOrEqual(100)
      expect(Number.isInteger(horse.condition)).toBe(true)
    }
  })

  it('assigns a name and color to each horse', () => {
    const horses = generateHorses()
    for (const horse of horses) {
      expect(horse.name).toBeTruthy()
      expect(horse.color).toBeDefined()
      expect(horse.color.name).toBeTruthy()
      expect(horse.color.hex).toMatch(/^#/)
    }
  })
})
