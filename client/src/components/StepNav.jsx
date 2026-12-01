import { STEPS } from '../state/schema.js'
import { useStore } from '../state/store.js'
import Button from './Button.jsx'

export default function StepNav() {
  const step = useStore((store) => store.state.workflowStep)
  const applyChange = useStore((store) => store.applyChange)

  return (
    <nav className="flex flex-wrap items-center justify-between gap-3">
      <Button disabled={step === 1} onClick={() => applyChange('workflowStep', step - 1)}>
        Back
      </Button>

      <ol className="flex gap-2 text-sm">
        {STEPS.map((label, index) => (
          <li
            key={label}
            aria-current={step === index + 1 ? 'step' : undefined}
            className={
              step === index + 1
                ? 'rounded-full bg-indigo-600 px-3 py-1 text-white'
                : 'rounded-full bg-white px-3 py-1 text-slate-500'
            }
          >
            {index + 1}. {label}
          </li>
        ))}
      </ol>

      <Button
        disabled={step === STEPS.length}
        onClick={() => applyChange('workflowStep', step + 1)}
      >
        Next
      </Button>
    </nav>
  )
}
