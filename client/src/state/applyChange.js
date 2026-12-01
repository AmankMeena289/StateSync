// Pure logic for changing the state. It has no React or browser code,
// so it is easy to test and can be reused when replaying events later.
import { computeSummary } from './schema.js'

const SIMPLE_FIELDS = ['workflowStep', 'dataSource', 'selectedId', 'role', 'pendingAction']

// Viewers can look around, but cannot edit the dashboard.
const VIEWER_FIELDS = ['role', 'workflowStep', 'selectedId']

/**
 * Applies one change, for example ('widgets.w1.title', 'Revenue').
 * Returns the new state and the event that describes the change,
 * or null if the change is not allowed or alters nothing.
 */
export function applyChange(state, field, value, { eventId, deviceId, ts }) {
  const [key, widgetId, property] = field.split('.')

  if (state.role === 'viewer' && !VIEWER_FIELDS.includes(key)) return null

  let newValue
  if (key === 'widgets') {
    newValue = changeWidgets(state.widgets, widgetId, property, value)
  } else if (key === 'drafts') {
    newValue = changeDrafts(state.drafts, widgetId, property, value)
  } else if (SIMPLE_FIELDS.includes(field)) {
    newValue = value
  } else {
    throw new Error(`Unknown state field: ${field}`)
  }

  if (JSON.stringify(newValue) === JSON.stringify(state[key])) return null

  const version = state.meta.version + 1
  const nextState = {
    ...state,
    [key]: newValue,
    meta: { version, deviceId, updatedAt: ts },
  }
  nextState.computed = computeSummary(nextState.widgets)

  return {
    state: nextState,
    event: { id: eventId, field, value, ts, deviceId, version },
  }
}

function changeWidgets(widgets, widgetId, property, value) {
  // 'widgets.<id>.title' edits one property of one widget.
  if (property) {
    return widgets.map((widget) =>
      widget.id === widgetId ? { ...widget, [property]: value } : widget,
    )
  }

  // 'widgets.<id>' with null removes the widget.
  if (value === null) {
    return widgets.filter((widget) => widget.id !== widgetId)
  }

  // Otherwise it adds the widget, or replaces it if it already exists.
  const exists = widgets.some((widget) => widget.id === widgetId)
  if (exists) {
    return widgets.map((widget) => (widget.id === widgetId ? value : widget))
  }
  return [...widgets, value]
}

function changeDrafts(drafts, widgetId, property, value) {
  const nextDrafts = { ...drafts }
  const draft = { ...nextDrafts[widgetId] }

  if (property && value !== null) {
    draft[property] = value
  } else if (property) {
    delete draft[property]
  }

  // Drop the whole entry when it is cleared or has nothing left in it.
  const clearAll = !property && value === null
  if (clearAll || Object.keys(draft).length === 0) {
    delete nextDrafts[widgetId]
  } else {
    nextDrafts[widgetId] = draft
  }
  return nextDrafts
}
