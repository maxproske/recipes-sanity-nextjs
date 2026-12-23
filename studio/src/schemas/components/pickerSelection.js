// A method step stores its ticked ingredients as a JSON string shaped like
// { [setTitle]: { [ingredientKey]: {...} } }. Set titles go stale when a set is
// renamed, so ticks are always looked up by ingredient key alone.
// Shared by the Studio picker and the website.
export function parseSelection(value) {
  try {
    return JSON.parse(value) || {}
  } catch {
    return {}
  }
}

export function selectedKeys(selection) {
  return new Set(Object.values(selection).flatMap((set) => Object.keys(set)))
}

export function toggleSelection(selection, setTitle, key, ingredient) {
  const wasSelected = selectedKeys(selection).has(key)
  const next = {}

  // Drop the key from every set, including ones since renamed
  Object.entries(selection).forEach(([title, set]) => {
    const { [key]: removed, ...rest } = set
    if (Object.keys(rest).length > 0) next[title] = rest
  })

  if (!wasSelected) {
    next[setTitle] = { ...next[setTitle], [key]: ingredient }
  }

  return next
}
