export function convertCups(value, cupInGrams, cup, standard) {
  if (cup === 'Weight') {
    return {
      value:
        standard === 'Metric'
          ? value * cupInGrams
          : (cupInGrams * value) / 28.35, // grams to oz
    }
  }

  if (cup === 'Volume') {
    return {
      value:
        standard === 'Metric'
          ? value * 250 // 250ml per cup
          : value * 8.32674, // fluid oz per cup
    }
  }

  return {}
}

const FRACTIONS = [
  [0, ''],
  [1 / 8, '⅛'],
  [1 / 6, '⅙'],
  [1 / 4, '¼'],
  [1 / 3, '⅓'],
  [3 / 8, '⅜'],
  [1 / 2, '½'],
  [5 / 8, '⅝'],
  [2 / 3, '⅔'],
  [3 / 4, '¾'],
  [5 / 6, '⅚'],
  [7 / 8, '⅞'],
  [1, ''],
]

// Units measured on a scale or jug, where decimals read better than fractions
const DECIMAL_UNITS = ['g', 'ml', 'oz', 'fl-oz']

/**
 * Turn an amount into the text shown on the page, without ever rounding away
 * a meaningful part of it (½ lemon must not become 1, nor 14 g yeast 0 oz).
 */
export function formatValue(value, unit) {
  if (!Number.isFinite(value) || value === 0) return ''

  if (!DECIMAL_UNITS.includes(unit)) {
    // Tolerance covers thirds typed as 0.33 / 0.333 / 0.67, also when scaled
    const whole = Math.floor(value)
    const match = FRACTIONS.find(
      ([size]) => Math.abs(value - whole - size) < 0.0101
    )
    if (match) {
      const number = whole + (match[0] === 1 ? 1 : 0)
      if (number || match[1]) return `${number || ''}${match[1]}`
    }
    return String(parseFloat(value.toFixed(2)))
  }

  if (value >= 10) return String(Math.round(value))
  return String(parseFloat(value.toFixed(value < 1 ? 2 : 1)))
}

/**
 * Return one 'amount' object from an array of 'amount' objects
 * If one meets the key:value pairs in filters
 *
 * @param {array} arr Array of 'amount' objects
 * @param {object} filters Key:Value pairs to compare against each object in the array
 */
export function filterAmounts(arr = [], filters = {}) {
  // For every `object` in `arr`
  const filtered = arr.filter((item) => {
    // Check every key in `filters`
    const keyCheck = Object.keys(filters).filter(
      (key) => item[key] === filters[key]
    )

    // Only return true if as many filter keys returned true as we passed on
    return keyCheck.length === Object.keys(filters).length
  })

  // console.log(arr, filters, filtered[0])

  return filtered.length ? filtered[0] : {}
}
