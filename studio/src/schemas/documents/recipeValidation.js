// Each check returns true, or the message shown when publishing is blocked.
export const hasSlug = (slug) =>
  slug?.current?.trim()
    ? true
    : 'Click Generate to give this recipe a web address.'

export const hasIngredients = (sets) =>
  sets?.some((set) => set.ingredients?.length > 0)
    ? true
    : 'Add at least one ingredient before publishing.'

export const hasMethod = (method) =>
  method?.length > 0 ? true : 'Add at least one step before publishing.'
