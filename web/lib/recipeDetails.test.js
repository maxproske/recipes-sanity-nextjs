import { describe, expect, it } from 'vitest'
import { formatUpdatedDate, splitTestingCredit } from './recipeDetails'

describe('recipe footer', () => {
  it.each([
    ['  (Taste tested January 29, 2023)', 'Taste tested January 29, 2023'],
    ['\n\nBake tested by Robin Dec 2022', 'Bake tested by Robin Dec 2022'],
    ['\n(Bake Tested by Max 12/27/22)s', 'Bake Tested by Max 12/27/22'],
    [' (Recipe tested November 15, 2024 by JP)', 'Recipe tested November 15, 2024 by JP'],
  ])('separates a closing credit in %s', (suffix, credit) => {
    expect(splitTestingCredit('Family favourite.' + suffix)).toEqual({
      description: 'Family favourite.',
      credit,
    })
  })

  it.each([null, undefined, 'First made October 2026.', 'We bake tested this in 2023.'])(
    'keeps the introduction intact for %s',
    (description) => {
      expect(splitTestingCredit(description)).toEqual({ description, credit: null })
    }
  )

  it('uses the Vancouver calendar date even after midnight UTC', () => {
    expect(formatUpdatedDate('2026-12-30T01:00:00Z')).toBe('December 29, 2026')
    expect(formatUpdatedDate(null)).toBeNull()
    expect(formatUpdatedDate('invalid')).toBeNull()
  })
})
