import { describe, expect, it } from 'vitest'
import {
  hasIngredients,
  hasMethod,
  hasSlug,
} from '../../studio/src/schemas/documents/recipeValidation'

describe('recipe validation', () => {
  it('blocks a recipe with only a title', () => {
    expect(hasSlug(undefined)).toEqual(expect.any(String))
    expect(hasIngredients(undefined)).toEqual(expect.any(String))
    expect(hasMethod(undefined)).toEqual(expect.any(String))
  })

  it('blocks sets that have no ingredients in them', () => {
    expect(hasIngredients([{ title: 'Dough' }, { ingredients: [] }])).toEqual(
      expect.any(String)
    )
  })

  it('allows a finished recipe', () => {
    expect(hasSlug({ current: 'veg-chop' })).toBe(true)
    expect(hasIngredients([{}, { ingredients: [{ _key: 'a' }] }])).toBe(true)
    expect(hasMethod([{ _key: 'a' }])).toBe(true)
  })
})
