// The central store. Every change to the working state goes through applyChange.
import { create } from 'zustand'
import { getDeviceId } from '../lib/device.js'
import { createId } from '../lib/id.js'
import { applyChange } from './applyChange.js'
import { createInitialState } from './schema.js'

// Keep the log short enough to store in the browser.
const MAX_EVENTS = 500

export const useStore = create((set, get) => ({
  state: createInitialState(getDeviceId()),
  events: [],

  applyChange(field, value) {
    const { state, events } = get()
    const result = applyChange(state, field, value, {
      eventId: createId('evt'),
      deviceId: getDeviceId(),
      ts: Date.now(),
    })
    if (!result) return

    if (import.meta.env.DEV) console.debug('[event]', result.event)

    set({
      state: result.state,
      events: [...events, result.event].slice(-MAX_EVENTS),
    })
  },
}))
