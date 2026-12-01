// User actions that need more than one change. Each one is built on applyChange,
// so every step still produces its own event.
import { createId } from '../lib/id.js'
import { PUBLISH_CHECKS, WIDGET_TYPES } from './schema.js'
import { useStore } from './store.js'

const change = (field, value) => useStore.getState().applyChange(field, value)

export function addWidget(type) {
  const { widgets } = useStore.getState().state
  const number = widgets.filter((widget) => widget.type === type).length + 1
  const widget = {
    id: createId('w'),
    type,
    title: `${WIDGET_TYPES[type].label} ${number}`,
    note: '',
  }
  change(`widgets.${widget.id}`, widget)
  change('selectedId', widget.id)
}

export function removeWidget(widgetId) {
  const { selectedId } = useStore.getState().state
  change(`drafts.${widgetId}`, null)
  change(`widgets.${widgetId}`, null)
  if (selectedId === widgetId) change('selectedId', null)
}

// Typed text is kept as a draft until the user saves it.
export function editDraft(widget, property, text) {
  const isSameAsSaved = text === widget[property]
  change(`drafts.${widget.id}.${property}`, isSameAsSaved ? null : text)
}

export function saveDraft(widgetId) {
  const draft = useStore.getState().state.drafts[widgetId] ?? {}
  for (const [property, text] of Object.entries(draft)) {
    change(`widgets.${widgetId}.${property}`, text)
  }
  change(`drafts.${widgetId}`, null)
}

export function discardDraft(widgetId) {
  change(`drafts.${widgetId}`, null)
}

export function togglePublishCheck(checkId) {
  const { pendingAction } = useStore.getState().state
  const current = pendingAction?.checked ?? []
  const checked = current.includes(checkId)
    ? current.filter((id) => id !== checkId)
    : [...current, checkId]

  change(
    'pendingAction',
    checked.length === 0
      ? null
      : { type: 'publish', checked, checksDone: checked.length, total: PUBLISH_CHECKS.length },
  )
}
