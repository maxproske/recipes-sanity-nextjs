import { expect, it } from 'vitest'

import { useStore } from './useStore'

it('steps through 2.5× in both directions', () => {
  const { incrementServes, resetServes } = useStore.getState()
  resetServes()
  for (const size of [2, 2.5, 3, 4]) {
    incrementServes(1)
    expect(useStore.getState().serves).toBe(size)
  }
  for (const size of [3, 2.5, 2, 1, 0.5, 0.5]) {
    incrementServes(-1)
    expect(useStore.getState().serves).toBe(size)
  }
  resetServes()
})
