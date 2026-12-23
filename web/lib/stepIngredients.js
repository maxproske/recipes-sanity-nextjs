import {
  parseSelection,
  selectedKeys,
} from '../../studio/src/schemas/components/pickerSelection'

// Resolve a method step's ticked ingredients to the full ingredients across
// every set, in the order the recipe lists them.
export function getStepIngredients(ingredients, ingredientSets) {
  const keys = selectedKeys(parseSelection(ingredients))

  return (ingredientSets || []).flatMap((set) =>
    (set.ingredients || []).filter((ingredient) => keys.has(ingredient._key))
  )
}
