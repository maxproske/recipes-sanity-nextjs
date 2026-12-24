import { create } from 'zustand'

const cupOptions = ['Cups', 'Weight', 'Volume']
const standardOptions = ['Metric', 'Imperial']
const temperatureOptions = [
  { value: 'celsius', abbr: 'ºC' },
  { value: 'fahrenheit', abbr: 'ºF' },
]

export const useStore = create((set) => ({
  // Serves — really a recipe multiplier (½×, 1×, 2×…). Recipes don't store a
  // yield, so it scales the whole recipe rather than counting servings.
  serves: 1,
  incrementServes: (direction) =>
    set(({ serves }) => {
      const steps = [0.5, 1, 2, 2.5, 3]
      const index = steps.indexOf(serves)
      if (index === -1) return { serves: serves + direction }
      const next = steps[Math.max(0, index + direction)]
      return { serves: next ?? serves + direction }
    }),
  resetServes: () => set(() => ({ serves: 1 })),

  // Cups
  cup: cupOptions[0],
  cupOptions,
  changeCup: (cup) => set(() => ({ cup })),

  // Weights
  standard: standardOptions[0],
  standardOptions,
  changeStandard: (standard) => set(() => ({ standard })),

  // Temperatures
  temperature: temperatureOptions[1].value,
  temperatureOptions,
  changeTemperature: (temperature) => set(() => ({ temperature })),
}))
