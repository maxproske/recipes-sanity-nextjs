import { describe, expect, it } from 'vitest'
import { getStepIngredients } from './stepIngredients'
import { toggleSelection } from '../../studio/src/schemas/components/pickerSelection'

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

  it('keeps ticks after their set is renamed', () => {
    const ticked = JSON.stringify({ 'Old name ': { flour: {} } })
    expect(getStepIngredients(ticked, sets)).toEqual([flour])
  })

  it('returns nothing for missing or malformed selections', () => {
    expect(getStepIngredients(undefined, sets)).toEqual([])
    expect(getStepIngredients('{oops', sets)).toEqual([])
    expect(getStepIngredients('null', sets)).toEqual([])
  })
})

describe('toggleSelection', () => {
  it('unticks an ingredient saved under an old set name', () => {
    const before = { Old: { flour: {}, butter: {} }, Dough: { flour: {} } }
    expect(toggleSelection(before, 'Dough', 'flour', {})).toEqual({
      Old: { butter: {} },
    })
  })

  it('ticks under the current set name', () => {
    expect(toggleSelection({}, 'Dough', 'flour', { id: 1 })).toEqual({
      Dough: { flour: { id: 1 } },
    })
  })
})
