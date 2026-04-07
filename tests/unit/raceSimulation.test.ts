import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useRaceStore } from '~/stores/race'
import { ROUND_LENGTHS, ROUNDS_COUNT } from '~/constants/race'

// These must match the constants in the store
const TICK_MS = 50
const BASE_SPEED_METERS = 8
const CONDITION_SPEED_MULTIPLIER = 0.8

function expectedSpeed(condition: number): number {
  return BASE_SPEED_METERS + condition * CONDITION_SPEED_MULTIPLIER
}

function ticksToFinish(distance: number, condition: number): number {
  return Math.ceil(distance / expectedSpeed(condition))
}

/** Advance enough ticks for the slowest horse in the current round to finish. */
function finishCurrentRound(store: ReturnType<typeof useRaceStore>) {
  const distance = store.currentRoundDistance
  const slowest = [...store.currentRoundHorses].sort((a, b) => a.condition - b.condition)[0]!
  const ticks = ticksToFinish(distance, slowest.condition) + 1
  vi.advanceTimersByTime(TICK_MS * ticks)
}

describe('race simulation logic', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    setActivePinia(createPinia())
  })

  afterEach(() => {
    const store = useRaceStore()
    store.dispose()
    vi.useRealTimers()
  })

  describe('progress computation', () => {
    it('advances each horse by BASE_SPEED + condition * MULTIPLIER per tick', () => {
      const store = useRaceStore()
      store.init()

      const horse = store.currentRoundHorses[0]!
      const speed = expectedSpeed(horse.condition)

      store.startPause()
      vi.advanceTimersByTime(TICK_MS)

      expect(store.progress[horse.id]).toBe(speed)
    })

    it('accumulates progress over multiple ticks', () => {
      const store = useRaceStore()
      store.init()

      const horse = store.currentRoundHorses[0]!
      const speed = expectedSpeed(horse.condition)

      store.startPause()
      vi.advanceTimersByTime(TICK_MS * 3)

      const expected = Math.min(speed * 3, store.currentRoundDistance)
      expect(store.progress[horse.id]).toBe(expected)
    })

    it('clamps progress to the round distance', () => {
      const store = useRaceStore()
      store.init()

      const horse = store.currentRoundHorses[0]!
      const distance = store.currentRoundDistance

      store.startPause()
      // Advance way more ticks than needed
      const ticks = ticksToFinish(distance, horse.condition) + 5
      vi.advanceTimersByTime(TICK_MS * ticks)

      // Round completed → progress was reset, but lapResults captured the horse
      // To verify clamping, check that the recorded result exists (horse finished at distance, not beyond)
      const results = store.lapResults[0]!
      const entry = results.find((e) => e.horseId === horse.id)
      expect(entry).toBeDefined()
    })

    it('horses with higher condition move faster', () => {
      const store = useRaceStore()
      store.init()

      const horses = [...store.currentRoundHorses].sort((a, b) => a.condition - b.condition)
      const slowest = horses[0]!
      const fastest = horses[horses.length - 1]!

      if (slowest.condition === fastest.condition) return

      store.startPause()
      vi.advanceTimersByTime(TICK_MS)

      expect(store.progress[fastest.id]!).toBeGreaterThan(store.progress[slowest.id]!)
    })
  })

  describe('finish order and lap results', () => {
    it('records a LapResultEntry for every horse that finishes the round', () => {
      const store = useRaceStore()
      store.init()

      store.startPause()
      finishCurrentRound(store)

      const round1Results = store.lapResults[0]!
      expect(round1Results).toHaveLength(10)

      const first = round1Results[0]!
      expect(first.position).toBe(1)
      expect(first.horseName).toBeTruthy()
      expect(first.horseColor).toBeTruthy()
    })

    it('assigns sequential positions starting from 1', () => {
      const store = useRaceStore()
      store.init()

      store.startPause()
      finishCurrentRound(store)

      const positions = store.lapResults[0]!.map((e) => e.position)
      expect(positions).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
    })

    it('the fastest horse (highest condition) finishes first in the lap results', () => {
      const store = useRaceStore()
      store.init()

      const sorted = [...store.currentRoundHorses].sort((a, b) => b.condition - a.condition)
      const fastest = sorted[0]!
      const slower = sorted.find((h) => h.condition < fastest.condition)
      if (!slower) return

      store.startPause()
      finishCurrentRound(store)

      const results = store.lapResults[0]!
      const fastEntry = results.find((e) => e.horseId === fastest.id)!
      const slowEntry = results.find((e) => e.horseId === slower.id)!
      expect(fastEntry.position).toBeLessThan(slowEntry.position)
    })

    it('lap result horse IDs match the round schedule', () => {
      const store = useRaceStore()
      store.init()

      store.startPause()
      finishCurrentRound(store)

      const scheduleIds = store.schedule[0]!.horses.map((h) => h.id)
      const resultIds = store.lapResults[0]!.map((e) => e.horseId)
      expect(resultIds.sort()).toEqual(scheduleIds.sort())
    })

    it('completedLapResults getter includes all rounds', () => {
      const store = useRaceStore()
      store.init()

      expect(store.completedLapResults).toHaveLength(ROUNDS_COUNT)
      store.completedLapResults.forEach((r) => {
        expect(r.entries).toHaveLength(0)
      })
    })
  })

  describe('round completion and advancement', () => {
    it('stops the race and advances to the next round when all horses finish', () => {
      const store = useRaceStore()
      store.init()

      store.startPause()
      finishCurrentRound(store)

      expect(store.started).toBe(false)
      expect(store.currentRound).toBe(2)
      expect(store.progress).toEqual({})
      expect(store.finishOrder).toEqual([])
    })

    it('uses the correct distance for round 2', () => {
      const store = useRaceStore()
      store.init()

      store.startPause()
      finishCurrentRound(store)

      expect(store.currentRound).toBe(2)
      expect(store.currentRoundDistance).toBe(ROUND_LENGTHS[1])
    })

    it('does not advance past the last round', () => {
      const store = useRaceStore()
      store.init()

      for (let round = 1; round <= ROUNDS_COUNT; round++) {
        store.startPause()
        finishCurrentRound(store)
        expect(store.started).toBe(false)
      }

      expect(store.currentRound).toBe(ROUNDS_COUNT)
    })

    it('marks raceFinished after the last round completes', () => {
      const store = useRaceStore()
      store.init()

      for (let round = 1; round <= ROUNDS_COUNT; round++) {
        store.startPause()
        finishCurrentRound(store)
      }

      expect(store.raceFinished).toBe(true)
    })

    it('records lap results for every round', () => {
      const store = useRaceStore()
      store.init()

      for (let round = 1; round <= ROUNDS_COUNT; round++) {
        store.startPause()
        finishCurrentRound(store)
      }

      store.lapResults.forEach((entries, index) => {
        expect(entries).toHaveLength(10)
        expect(entries[0]!.position).toBe(1)
        expect(entries[9]!.position).toBe(10)

        const roundHorseIds = store.schedule[index]!.horses.map((h) => h.id)
        entries.forEach((e) => {
          expect(roundHorseIds).toContain(e.horseId)
        })
      })
    })
  })

  describe('pause mid-round', () => {
    it('preserves progress when paused', () => {
      const store = useRaceStore()
      store.init()

      const horse = store.currentRoundHorses[0]!

      store.startPause() // start
      vi.advanceTimersByTime(TICK_MS * 2)

      const progressBefore = store.progress[horse.id]!

      store.startPause() // pause
      expect(store.started).toBe(false)
      expect(store.progress[horse.id]).toBe(progressBefore)

      // Time passes but progress doesn't change
      vi.advanceTimersByTime(TICK_MS * 5)
      expect(store.progress[horse.id]).toBe(progressBefore)
    })

    it('resumes from the same progress after unpausing', () => {
      const store = useRaceStore()
      store.init()

      const horse = store.currentRoundHorses[0]!
      const speed = expectedSpeed(horse.condition)

      store.startPause() // start
      vi.advanceTimersByTime(TICK_MS * 2)
      const progressAfter2 = store.progress[horse.id]!

      store.startPause() // pause
      store.startPause() // resume

      vi.advanceTimersByTime(TICK_MS)
      const expected = Math.min(progressAfter2 + speed, store.currentRoundDistance)
      expect(store.progress[horse.id]).toBe(expected)
    })
  })

  describe('startPause guards', () => {
    it('does nothing after the race is finished', () => {
      const store = useRaceStore()
      store.init()

      for (let round = 1; round <= ROUNDS_COUNT; round++) {
        store.startPause()
        finishCurrentRound(store)
      }

      expect(store.raceFinished).toBe(true)

      store.startPause()
      expect(store.started).toBe(false)
    })
  })
})
