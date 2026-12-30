const updatedDate = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'long',
  timeZone: 'America/Vancouver',
})

export function formatUpdatedDate(timestamp) {
  if (!timestamp) return null
  const date = new Date(timestamp)
  return Number.isNaN(date.getTime()) ? null : updatedDate.format(date)
}

// Testing credits are either parenthesized or on their own final line.
// One older credit has a stray "s" after the closing parenthesis.
const testingCredit = /(?:^|\n\s*|(?=\())(\()?((?:bake|taste|recipe) tested\b[^()\n]*\d{2}[^()\n]*)(\)s?)?\s*$/i

export function splitTestingCredit(description) {
  const match = description?.match(testingCredit)
  if (!match || Boolean(match[1]) !== Boolean(match[3])) {
    return { description, credit: null }
  }
  return {
    description: description.slice(0, match.index).trimEnd(),
    credit: match[2].trim(),
  }
}
