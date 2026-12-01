import { addWidget } from '../../state/actions.js'
import { WIDGET_TYPES } from '../../state/schema.js'
import { useStore } from '../../state/store.js'
import Button from '../Button.jsx'
import WidgetEditor from '../WidgetEditor.jsx'
import WidgetList from '../WidgetList.jsx'

export default function ArrangeStep() {
  const isViewer = useStore((store) => store.state.role === 'viewer')

  return (
    <div>
      <h2 className="mb-3 text-lg font-semibold">Arrange your widgets</h2>

      <div className="mb-4 flex flex-wrap gap-2">
        {Object.entries(WIDGET_TYPES).map(([type, { label }]) => (
          <Button key={type} variant="primary" disabled={isViewer} onClick={() => addWidget(type)}>
            Add {label.toLowerCase()}
          </Button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <WidgetList />
        <WidgetEditor />
      </div>
    </div>
  )
}
