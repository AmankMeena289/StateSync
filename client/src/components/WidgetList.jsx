import { removeWidget } from '../state/actions.js'
import { WIDGET_TYPES } from '../state/schema.js'
import { useStore } from '../state/store.js'
import Button from './Button.jsx'

export default function WidgetList() {
  const widgets = useStore((store) => store.state.widgets)
  const drafts = useStore((store) => store.state.drafts)
  const selectedId = useStore((store) => store.state.selectedId)
  const isViewer = useStore((store) => store.state.role === 'viewer')
  const applyChange = useStore((store) => store.applyChange)

  if (widgets.length === 0) {
    return <p className="text-sm text-slate-500">No widgets yet.</p>
  }

  return (
    <ul className="space-y-2">
      {widgets.map((widget) => (
        <li
          key={widget.id}
          className={`flex items-center gap-2 rounded border p-2 ${
            widget.id === selectedId ? 'border-indigo-600 bg-indigo-50' : 'border-slate-200'
          }`}
        >
          <button
            type="button"
            className="flex-1 text-left"
            aria-pressed={widget.id === selectedId}
            onClick={() => applyChange('selectedId', widget.id)}
          >
            <span className="block text-sm font-medium">{widget.title || 'Untitled'}</span>
            <span className="text-xs text-slate-500">
              {WIDGET_TYPES[widget.type].label}
              {drafts[widget.id] && <span className="ml-2 text-amber-700">Unsaved changes</span>}
            </span>
          </button>

          <Button
            variant="danger"
            disabled={isViewer}
            aria-label={`Remove ${widget.title || 'widget'}`}
            onClick={() => removeWidget(widget.id)}
          >
            Remove
          </Button>
        </li>
      ))}
    </ul>
  )
}
