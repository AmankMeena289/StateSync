import Header from '../components/Header.jsx'
import StepNav from '../components/StepNav.jsx'
import ArrangeStep from '../components/steps/ArrangeStep.jsx'
import DataSourceStep from '../components/steps/DataSourceStep.jsx'
import PublishStep from '../components/steps/PublishStep.jsx'
import { useStore } from '../state/store.js'

const STEP_COMPONENTS = {
  1: DataSourceStep,
  2: ArrangeStep,
  3: PublishStep,
}

export default function DesignerPage({ email, syncStatus, onLogout }) {
  const step = useStore((store) => store.state.workflowStep)
  const CurrentStep = STEP_COMPONENTS[step]

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Header email={email} syncStatus={syncStatus} onLogout={onLogout} />
      <main className="mx-auto max-w-4xl space-y-4 p-4">
        <StepNav />
        <section className="rounded-lg bg-white p-6 shadow-sm">
          <CurrentStep />
        </section>
      </main>
    </div>
  )
}
