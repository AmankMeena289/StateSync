// The shape of a user's working session. See docs/state-schema.md.

export const DATA_SOURCES = [
  { id: 'sales', label: 'Sales database' },
  { id: 'analytics', label: 'Web analytics' },
  { id: 'inventory', label: 'Inventory spreadsheet' },
]

// `load` is a rough cost of drawing one widget of that type.
export const WIDGET_TYPES = {
  chart: { label: 'Chart', load: 3 },
  table: { label: 'Table', load: 5 },
  note: { label: 'Note', load: 1 },
}

export const PUBLISH_CHECKS = [
  { id: 'data', label: 'The data source is correct' },
  { id: 'layout', label: 'The widgets are arranged the way I want' },
  { id: 'review', label: 'I have reviewed the titles and notes' },
]

export const STEPS = ['Data source', 'Arrange', 'Publish']

export function computeSummary(widgets) {
  return {
    totalWidgets: widgets.length,
    estLoad: widgets.reduce((total, widget) => total + WIDGET_TYPES[widget.type].load, 0),
  }
}

export function createInitialState(deviceId) {
  return {
    route: 'designer',
    workflowStep: 1,
    dataSource: null,
    widgets: [],
    selectedId: null,
    drafts: {},
    computed: computeSummary([]),
    role: 'editor',
    pendingAction: null,
    meta: { version: 0, deviceId, updatedAt: 0 },
  }
}
