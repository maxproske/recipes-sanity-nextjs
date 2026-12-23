import { describe, expect, it } from 'vitest'
import { getStepIngredients } from './stepIngredients'

const flour = { _key: 'flour' }
const butter = { _key: 'butter' }
const raisins = { _key: 'raisins' }
const sets = [
  { title: 'Dough', ingredients: [flour, butter] },
  { title: 'Fillings', ingredients: [raisins] },
  { title: 'Empty' },
]

describe('getStepIngredients', () => {
  it('keeps ticked ingredients from every set, in recipe order', () => {
    const ticked = JSON.stringify({
      Fillings: { raisins: {} },
      Dough: { flour: {} },
    })
    expect(getStepIngredients(ticked, sets)).toEqual([flour, raisins])
  })

  it('returns nothing for missing or malformed selections', () => {
    expect(getStepIngredients(undefined, sets)).toEqual([])
    expect(getStepIngredients('{oops', sets)).toEqual([])
    expect(getStepIngredients('null', sets)).toEqual([])
  })
})
