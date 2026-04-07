import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useRaceStore } from '~/stores/race'
import { ROUNDS_COUNT, ROUND_LENGTHS } from '~/constants/race'

describe('raceStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('initializes with horses and empty schedule', () => {
    const store = useRaceStore()
    expect(store.horses.length).toBeGreaterThan(0)
    expect(store.schedule).toHaveLength(0)
    expect(store.currentRound).toBe(1)
    expect(store.started).toBe(false)
  })

  describe('init', () => {
    it('generates horses and schedule', () => {
      const store = useRaceStore()
      store.init()
      expect(store.horses.length).toBe(20)
      expect(store.schedule).toHaveLength(ROUNDS_COUNT)
      expect(store.currentRound).toBe(1)
      expect(store.finishOrder).toEqual([])
    })
  })

  describe('generate', () => {
    it('regenerates schedule and resets progress', () => {
      const store = useRaceStore()
      store.init()
      store.generate()
      expect(store.schedule).toHaveLength(ROUNDS_COUNT)
      expect(store.currentRound).toBe(1)
      expect(store.started).toBe(false)
      expect(store.finishOrder).toEqual([])
    })
  })

  describe('getters', () => {
    it('currentRoundDistance returns the correct distance for current round', () => {
      const store = useRaceStore()
      store.init()
      expect(store.currentRoundDistance).toBe(ROUND_LENGTHS[0])
    })

    it('currentRoundHorses returns 10 horses for the current round', () => {
      const store = useRaceStore()
      store.init()
      expect(store.currentRoundHorses).toHaveLength(10)
    })

    it('raceFinished is false initially', () => {
      const store = useRaceStore()
      store.init()
      expect(store.raceFinished).toBe(false)
    })

    it('finishPosition returns null for a horse that has not finished', () => {
      const store = useRaceStore()
      store.init()
      const horseId = store.horses[0]!.id
      expect(store.finishPosition(horseId)).toBeNull()
    })
  })

  describe('startPause', () => {
    it('does nothing when no schedule exists', () => {
      const store = useRaceStore()
      // No init, schedule is empty, currentRoundHorses will be []
      store.startPause()
      expect(store.started).toBe(false)
    })

    it('starts the race', () => {
      const store = useRaceStore()
      store.init()
      store.startPause()
      expect(store.started).toBe(true)
    })

    it('pauses the race when already started', () => {
      const store = useRaceStore()
      store.init()
      store.startPause() // start
      store.startPause() // pause
      expect(store.started).toBe(false)
    })
  })
})
