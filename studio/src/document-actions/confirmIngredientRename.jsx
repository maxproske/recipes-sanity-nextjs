import React, { useState } from 'react'
import { useClient, useDocumentOperation } from 'sanity'
import { Box, Button, Flex, Stack, Text } from '@sanity/ui'
import { getRename, uniqueRecipeTitles } from './ingredientRename'

const RECIPES_USING =
  '*[_type == "recipe" && references($id)]{ _id, title }'

const wrapped = new WeakMap()

// Wrap the publish action so renaming a shared ingredient asks first. Cached
// because a new component each time would lose the open dialog's state.
export function confirmIngredientRename(PublishAction) {
  if (!wrapped.has(PublishAction)) {
    wrapped.set(PublishAction, createAction(PublishAction))
  }
  return wrapped.get(PublishAction)
}

function createAction(PublishAction) {
  function ConfirmRenamePublishAction(props) {
    const original = PublishAction(props)
    const client = useClient({ apiVersion: '2025-03-01' }).withConfig({
      perspective: 'raw',
      useCdn: false,
    })
    const { patch } = useDocumentOperation(props.id, props.type)
    const [checking, setChecking] = useState(false)
    // null = closed; recipes is null when the lookup failed
    const [pending, setPending] = useState(null)

    if (!original) return original

    const rename = getRename(props.published, props.draft)

    const handlePublish = async () => {
      if (!rename) {
        original.onHandle?.()
        return
      }

      setChecking(true)
      let recipes = null
      try {
        recipes = uniqueRecipeTitles(
          await client.fetch(RECIPES_USING, { id: props.id })
        )
      } catch (error) {
        console.error('Could not look up recipes using ingredient', error)
      }
      setChecking(false)

      if (recipes?.length === 0) {
        original.onHandle?.()
        return
      }
      setPending({ ...rename, recipes })
    }

    const close = () => setPending(null)

    return {
      ...original,
      disabled: original.disabled || checking,
      onHandle: handlePublish,
      dialog: pending
        ? {
            type: 'dialog',
            header: 'That’s probably not what you meant to do',
            onClose: close,
            content: (
              <RenameWarning
                {...pending}
                onKeep={() => {
                  patch.execute([{ set: { title: props.published.title } }])
                  close()
                }}
                onRename={() => {
                  close()
                  original.onHandle?.()
                }}
              />
            ),
          }
        : original.dialog,
    }
  }

  ConfirmRenamePublishAction.action = PublishAction.action
  ConfirmRenamePublishAction.displayName = 'ConfirmRenamePublishAction'
  return ConfirmRenamePublishAction
}

function RenameWarning({ from, to, recipes, onKeep, onRename }) {
  return (
    <Stack space={4}>
      <Text>
        This will rename <strong>{from}</strong> to <strong>{to}</strong>{' '}
        everywhere, in{' '}
        {recipes
          ? recipes.length === 1
            ? '1 recipe'
            : `${recipes.length} recipes`
          : 'every recipe that uses it'}
        {recipes ? ':' : '.'}
      </Text>
      {recipes && (
        <Box style={{ maxHeight: 200, overflowY: 'auto' }}>
          <Stack as="ul" space={3}>
            {recipes.map((title, index) => (
              <Text as="li" key={`${title}-${index}`} size={1}>
                {title}
              </Text>
            ))}
          </Stack>
        </Box>
      )}
      <Text>
        To use {to} in just one recipe, keep {from} here. Then open that recipe,
        clear the ingredient, and search for or create {to}.
      </Text>
      <Flex gap={2} justify="flex-end" wrap="wrap">
        <Button
          mode="ghost"
          tone="critical"
          text="Rename everywhere"
          onClick={onRename}
        />
        <Button tone="primary" text={`Keep ${from}`} onClick={onKeep} autoFocus />
      </Flex>
    </Stack>
  )
}
