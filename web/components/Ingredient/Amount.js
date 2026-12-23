import React, { useState } from 'react'
import PropTypes from 'prop-types'
import { Portal } from 'react-portal'
import { InformationCircleIcon } from '@heroicons/react/20/solid'

import { units } from '../../../studio/src/schemas/components/amountSettings'
import { useStore } from '../../hooks/useStore'
import IngredientModal from './IngredientModal'
import { convertCups, filterAmounts, formatValue } from './amountHelpers'

function hasModalContent(ingredient) {
  const { alternativeNames } = ingredient

  return alternativeNames && alternativeNames.length > 0
}

function Amount({ ingredient, dot }) {
  const [openModal, setOpenModal] = useState(false)

  const { amount, note } = ingredient

  const amounts = amount ? amount.amounts : []

  const { cupInGrams } = ingredient.ingredient

  const cup = useStore((state) => state.cup)
  const serves = useStore((state) => state.serves)
  const standard = useStore((state) => state.standard)

  // const amountBase = {}
  // unit ? { ...amountBase, ...units[unit] } : { ...amountBase }

  const amountBase = amount?.unit
    ? { ...amount, ...units[amount.unit] }
    : amount

  // Get all amounts and update values for serves
  const displayAmounts = amounts.map((item) => ({
    ...item, // Item base
    // Update value client-side for serves. Fuzzy amounts like "to taste" have
    // no numeric value — keep them undefined instead of producing NaN.
    value: Number.isFinite(item.value) ? item.value * serves : undefined,
    ...units[item.unit], // Get unit title/plural
  }))

  let displayAmount = {}

  if (displayAmounts.length > 0) {
    // Show converted amounts depending on state
    if (
      amountBase.standard === 'Imperial' ||
      amountBase.standard === 'Metric'
    ) {
      displayAmount = filterAmounts(displayAmounts, { standard })

      // No stored conversion for the selected standard — e.g. an AI-imported
      // amount that kept only its base unit, or an Imperial-only weight viewed
      // in the default Metric mode. Fall back to the original (base) entry so
      // the amount still renders instead of silently vanishing.
      if (!displayAmount.value && displayAmounts.length) {
        displayAmount = displayAmounts[0]
      }
    } else if (
      amountBase.standard === 'Traditional' &&
      amountBase.unit === 'cup'
    ) {
      switch (cup) {
        case 'Cups':
          displayAmount = filterAmounts(displayAmounts, { unit: 'cup' })
          break

        case 'Volume':
        case 'Weight': {
          // Weight needs to know how heavy a cup of this ingredient is. Without
          // that, keep showing cups rather than a unit with no number.
          if (cup === 'Weight' && !cupInGrams) {
            displayAmount = filterAmounts(displayAmounts, { unit: 'cup' })
            break
          }

          const volumeUnit = standard === 'Imperial' ? 'fl-oz' : 'ml'
          const weightUnit = standard === 'Imperial' ? 'oz' : 'g'
          const convertedUnit = cup === 'Weight' ? weightUnit : volumeUnit
          displayAmount = {
            unit: convertedUnit,
            ...units[convertedUnit],
            ...convertCups(
              amountBase.value * serves,
              cupInGrams,
              cup,
              standard
            ),
          }
          break
        }

        default:
          displayAmount = filterAmounts(displayAmounts, { unit: 'cup' })

          break
      }
    } else {
      const [displayAmountsFirst] = displayAmounts
      displayAmount = displayAmountsFirst
    }
  } else {
    // Fallback to initial value
    displayAmount = { ...amount }
  }

  const valueText = formatValue(displayAmount.value, displayAmount.unit)
  // Allow for thirds typed as 0.333, so 3 × 0.333 cups still counts as one
  const isPlural = displayAmount.value > 1.01

  // A plain quantity has no unit of its own; the ingredient is the unit
  const isQuantity = displayAmount.unit === 'quantity'
  const unitText = isQuantity
    ? ''
    : (isPlural && displayAmount.plural) || displayAmount.single
  const title =
    (isQuantity && isPlural && ingredient.ingredient.plural) ||
    ingredient.ingredient.title

  return (
    <span className="w-full inline-flex group relative py-1">
      {dot && (
        <span className="hidden sm:inline text-caramel-400 pr-1 text-lg leading-none">
          •
        </span>
      )}
      <span className="flex-1">
        {(valueText || unitText) && (
          <span className="font-mono text-xs text-caramel-700 whitespace-nowrap">
            {valueText && (
              <span
                className={
                  /[^\d.]/.test(valueText)
                    ? 'transform scale-125 inline-block'
                    : undefined
                }
              >
                {valueText}
              </span>
            )}
            {valueText ? ` ` : ``}
            {unitText}
            {` `}
          </span>
        )}
        <span className="text-sm font-serif text-caramel-900 group-hover:text-caramel-700">
          {note ? (
            <>
              {title}
              <br />
              <span className="text-caramel-500 italic">{note}</span>
            </>
          ) : (
            title
          )}
        </span>
      </span>
      {hasModalContent(ingredient.ingredient) && (
        <>
          {/* Only the icon opens the modal — the rest of the row is a
              tap-to-tick target. */}
          <button
            className="ml-auto opacity-50 group-hover:opacity-100 transition-opacity duration-100 pl-2 pr-1 -my-1 py-1"
            type="button"
            aria-label={`Other names for ${title}`}
            onClick={() => setOpenModal(true)}
          >
            <InformationCircleIcon className="w-4 h-auto text-caramel-500" />
          </button>
          {openModal && (
            <Portal>
              <IngredientModal
                ingredient={ingredient.ingredient}
                close={() => setOpenModal(false)}
              />
            </Portal>
          )}
        </>
      )}
    </span>
  )
}

export default Amount
