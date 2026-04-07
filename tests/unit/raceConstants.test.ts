import { describe, it, expect } from 'vitest'
import { ROUND_LENGTHS, ROUNDS_COUNT } from '~/constants/race'

describe('race constants', () => {
  it('has 6 rounds', () => {
    expect(ROUNDS_COUNT).toBe(6)
    expect(ROUND_LENGTHS).toHaveLength(6)
  })

  it('has correct round lengths', () => {
    expect(ROUND_LENGTHS).toEqual([1200, 1400, 1600, 1800, 2000, 2200])
  })
})
