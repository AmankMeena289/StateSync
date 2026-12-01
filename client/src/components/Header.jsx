import { useStore } from '../state/store.js'

export default function Header() {
  const { totalWidgets, estLoad } = useStore((store) => store.state.computed)
  const role = useStore((store) => store.state.role)
  const applyChange = useStore((store) => store.applyChange)

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 p-4">
        <h1 className="text-xl font-bold">StateSync</h1>

        <p className="text-sm text-slate-600" aria-live="polite">
          Total widgets: <strong>{totalWidgets}</strong> · Estimated load:{' '}
          <strong>{estLoad}</strong>
        </p>

        <label className="flex items-center gap-2 text-sm">
          Role
          <select
            className="rounded border border-slate-300 bg-white p-1"
            value={role}
            onChange={(event) => applyChange('role', event.target.value)}
          >
            <option value="editor">Editor</option>
            <option value="viewer">Viewer</option>
          </select>
        </label>
      </div>
    </header>
  )
}
