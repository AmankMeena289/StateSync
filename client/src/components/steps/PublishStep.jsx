import { togglePublishCheck } from '../../state/actions.js'
import { PUBLISH_CHECKS } from '../../state/schema.js'
import { useStore } from '../../state/store.js'

export default function PublishStep() {
  const pendingAction = useStore((store) => store.state.pendingAction)
  const isViewer = useStore((store) => store.state.role === 'viewer')
  const checked = pendingAction?.checked ?? []

  return (
    <div>
      <h2 className="mb-3 text-lg font-semibold">Publish checklist</h2>

      <ul className="space-y-2">
        {PUBLISH_CHECKS.map((check) => (
          <li key={check.id}>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={checked.includes(check.id)}
                disabled={isViewer}
                onChange={() => togglePublishCheck(check.id)}
              />
              {check.label}
            </label>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-sm font-medium" aria-live="polite">
        {checked.length === PUBLISH_CHECKS.length
          ? 'All checks done. Ready to publish.'
          : `${checked.length} of ${PUBLISH_CHECKS.length} checks done`}
      </p>
    </div>
  )
}
