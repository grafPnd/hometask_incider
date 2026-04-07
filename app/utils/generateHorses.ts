import { HORSE_COLORS, HORSE_NAMES } from '~/constants/horses'
import { shuffleArray } from '~/utils/shuffleArray'

const MAX_HORSES_COUNT = 20

export type Color = {
  name: string
  hex: string
}

export type Horse = {
  id: number
  name: string
  condition: number
  color: Color
}

function randomCondition(): number {
  return Math.floor(Math.random() * 100) + 1
}

export function generateHorses(): Horse[] {
  const shuffledNames = shuffleArray(HORSE_NAMES)
  const shuffledColors = shuffleArray(HORSE_COLORS)
  const horsesCount = MAX_HORSES_COUNT

  return Array.from({ length: horsesCount }, (_, index) => {
    const name = shuffledNames[index % shuffledNames.length] ?? HORSE_NAMES[0]
    const color = shuffledColors[index % shuffledColors.length] ?? HORSE_COLORS[0]

    return {
      id: index + 1,
      name,
      condition: randomCondition(),
      color: color,
    }
  })
}
