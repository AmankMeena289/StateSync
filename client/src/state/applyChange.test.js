import assert from 'node:assert/strict'
import { test } from 'node:test'
import { applyChange } from './applyChange.js'
import { createInitialState } from './schema.js'

const info = { eventId: 'evt_1', deviceId: 'dev_a', ts: 1000 }
const chart = { id: 'w1', type: 'chart', title: 'Chart 1', note: '' }

// Applies several changes in a row and returns the final state.
function run(changes, state = createInitialState('dev_a')) {
  return changes.reduce(
    (current, [field, value]) => applyChange(current, field, value, info)?.state ?? current,
    state,
  )
}

test('a change bumps the version and creates an event', () => {
  const result = applyChange(createInitialState('dev_a'), 'dataSource', 'sales', info)

  assert.equal(result.state.dataSource, 'sales')
  assert.deepEqual(result.state.meta, { version: 1, deviceId: 'dev_a', updatedAt: 1000 })
  assert.deepEqual(result.event, {
    id: 'evt_1',
    field: 'dataSource',
    value: 'sales',
    ts: 1000,
    deviceId: 'dev_a',
    version: 1,
  })
})

test('a change that alters nothing is ignored', () => {
  assert.equal(applyChange(createInitialState('dev_a'), 'workflowStep', 1, info), null)
})

test('widgets can be added, edited and removed, and the summary follows', () => {
  const added = run([['widgets.w1', chart]])
  assert.deepEqual(added.computed, { totalWidgets: 1, estLoad: 3 })

  const edited = run([['widgets.w1.title', 'Revenue']], added)
  assert.equal(edited.widgets[0].title, 'Revenue')

  const removed = run([['widgets.w1', null]], edited)
  assert.deepEqual(removed.computed, { totalWidgets: 0, estLoad: 0 })
})

test('clearing the last draft removes the widget entry', () => {
  const typed = run([['drafts.w1.title', 'Rev']])
  assert.deepEqual(typed.drafts, { w1: { title: 'Rev' } })

  assert.deepEqual(run([['drafts.w1.title', null]], typed).drafts, {})
})

test('an empty string is a real draft', () => {
  assert.deepEqual(run([['drafts.w1.note', '']]).drafts, { w1: { note: '' } })
})

test('a viewer can navigate but cannot edit', () => {
  const viewer = run([['role', 'viewer']])

  assert.equal(applyChange(viewer, 'dataSource', 'sales', info), null)
  assert.equal(applyChange(viewer, 'widgets.w1', chart, info), null)
  assert.equal(run([['workflowStep', 2]], viewer).workflowStep, 2)
})

test('an unknown field is rejected', () => {
  assert.throws(() => applyChange(createInitialState('dev_a'), 'nope', 1, info))
})
