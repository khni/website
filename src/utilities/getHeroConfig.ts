import { Hero } from '@/payload-types'

export const getHeroConfig = (h: number | Hero | null | undefined) => {
  const isHero =
    h !== null &&
    h !== undefined &&
    typeof h === 'object' &&
    'heroImageType' in h &&
    'backgroundType' in h

  if (isHero) {
    return h
  }
}
