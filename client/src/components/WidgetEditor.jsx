import { discardDraft, editDraft, saveDraft } from '../state/actions.js'
import { useStore } from '../state/store.js'
import Button from './Button.jsx'

const INPUT_STYLE =
  'mt-1 block w-full rounded border border-slate-300 p-2 disabled:bg-slate-50 disabled:opacity-60'

export default function WidgetEditor() {
  const widget = useStore((store) =>
    store.state.widgets.find((item) => item.id === store.state.selectedId),
  )
  const draft = useStore((store) => store.state.drafts[store.state.selectedId])
  const isViewer = useStore((store) => store.state.role === 'viewer')

  if (!widget) {
    return <p className="text-sm text-slate-500">Select a widget to edit it.</p>
  }

  // Show what the user is typing, or the saved text if there is no draft.
  const title = draft?.title ?? widget.title
  const note = draft?.note ?? widget.note

  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault()
        saveDraft(widget.id)
      }}
    >
      <label className="block text-sm">
        Title
        <input
          className={INPUT_STYLE}
          value={title}
          disabled={isViewer}
          onChange={(event) => editDraft(widget, 'title', event.target.value)}
        />
      </label>

      <label className="block text-sm">
        Note
        <textarea
          className={INPUT_STYLE}
          rows={4}
          value={note}
          disabled={isViewer}
          onChange={(event) => editDraft(widget, 'note', event.target.value)}
        />
      </label>

      <div className="flex items-center gap-2">
        <Button type="submit" variant="primary" disabled={isViewer || !draft}>
          Save
        </Button>
        <Button disabled={isViewer || !draft} onClick={() => discardDraft(widget.id)}>
          Discard
        </Button>
        {draft && <span className="text-xs text-amber-700">Unsaved changes</span>}
      </div>
    </form>
  )
}
