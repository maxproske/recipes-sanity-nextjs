const normalize = (title) =>
  (title || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()

// Ingredients are shared by reference, so publishing a new title changes every
// recipe that uses it. Tidying capitals, spacing or punctuation isn't a rename.
export function getRename(published, draft) {
  if (!published?.title || !draft) return null
  if (normalize(published.title) === normalize(draft.title)) return null
  return { from: published.title, to: draft.title?.trim() || 'Untitled' }
}

// A recipe with unpublished edits comes back twice, as published and draft
export function uniqueRecipeTitles(recipes) {
  const byId = new Map()
  recipes.forEach(({ _id, title }) =>
    byId.set(_id.replace(/^drafts\./, ''), title || 'Untitled')
  )
  return [...byId.values()].sort((a, b) => a.localeCompare(b))
}
