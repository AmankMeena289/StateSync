import { DATA_SOURCES } from '../../state/schema.js'
import { useStore } from '../../state/store.js'

export default function DataSourceStep() {
  const dataSource = useStore((store) => store.state.dataSource)
  const isViewer = useStore((store) => store.state.role === 'viewer')
  const applyChange = useStore((store) => store.applyChange)

  return (
    <div>
      <h2 className="mb-3 text-lg font-semibold">Choose a data source</h2>
      <label className="block text-sm">
        Data source
        <select
          className="mt-1 block w-full max-w-sm rounded border border-slate-300 bg-white p-2 disabled:opacity-50"
          value={dataSource ?? ''}
          disabled={isViewer}
          onChange={(event) => applyChange('dataSource', event.target.value || null)}
        >
          <option value="">Select one…</option>
          {DATA_SOURCES.map((source) => (
            <option key={source.id} value={source.id}>
              {source.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}
