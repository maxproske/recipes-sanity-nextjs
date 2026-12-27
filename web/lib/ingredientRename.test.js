import { describe, expect, it } from 'vitest'
import {
  getRename,
  uniqueRecipeTitles,
} from '../../studio/src/document-actions/ingredientRename'

describe('getRename', () => {
  it('catches one ingredient becoming another', () => {
    expect(getRename({ title: 'Carrot' }, { title: 'Black beans' })).toEqual({
      from: 'Carrot',
      to: 'Black beans',
    })
    expect(getRename({ title: 'Orange' }, { title: 'Orange Zest' })).toEqual({
      from: 'Orange',
      to: 'Orange Zest',
    })
  })

  it('catches a cleared title', () => {
    expect(getRename({ title: 'Carrot' }, {})).toEqual({
      from: 'Carrot',
      to: 'Untitled',
    })
  })

  it('ignores tidying capitals, spacing and punctuation', () => {
    expect(
      getRename({ title: 'Long-grain rice ' }, { title: 'Long Grain Rice' })
    ).toBeNull()
  })

  it('ignores new ingredients and ones without edits', () => {
    expect(getRename(null, { title: 'Carrot' })).toBeNull()
    expect(getRename({ title: 'Carrot' }, null)).toBeNull()
  })
})

describe('uniqueRecipeTitles', () => {
  it('counts a recipe and its draft once, sorted by title', () => {
    expect(
      uniqueRecipeTitles([
        { _id: 'b', title: 'Veg Chop' },
        { _id: 'drafts.b', title: 'Veg Chop' },
        { _id: 'a', title: 'Beef Stew' },
      ])
    ).toEqual(['Beef Stew', 'Veg Chop'])
  })
})
