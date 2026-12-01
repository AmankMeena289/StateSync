// Keeps the working session in localStorage so it survives a refresh or crash.
// localStorage writes are synchronous, so even the last keystroke is kept.
import { useStore } from './store.js'

const storageKey = (ownerId) => `statesync:session:${ownerId}`

export function readSession(ownerId) {
  try {
    return JSON.parse(localStorage.getItem(storageKey(ownerId)))
  } catch (error) {
    console.warn('Could not read the saved session', error)
    return null
  }
}

function writeSession(ownerId, session) {
  try {
    localStorage.setItem(storageKey(ownerId), JSON.stringify(session))
  } catch (error) {
    // Storage can be full or blocked. The app keeps working in memory.
    console.warn('Could not save the session', error)
  }
}

/**
 * Restores the saved session into the store, then saves every later change.
 * Returns a function that stops saving.
 */
export function startPersistence(ownerId) {
  useStore.getState().openSession(readSession(ownerId))

  return useStore.subscribe(({ state, events }) => {
    writeSession(ownerId, { state, events })
  })
}
