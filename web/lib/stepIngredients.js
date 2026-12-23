// A method step stores its ticked ingredients as a JSON string shaped like
// { [setTitle]: { [ingredientKey]: {...} } }. Resolve that to the full
// ingredients across every set, in the order the recipe lists them.
export function getStepIngredients(ingredients, ingredientSets) {
  let selected
  try {
    selected = JSON.parse(ingredients) || {}
  } catch {
    return []
  }

  return (ingredientSets || []).flatMap((set) =>
    (set.ingredients || []).filter(
      (ingredient) => selected[set.title]?.[ingredient._key]
    )
  )
}
