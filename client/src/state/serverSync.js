// Keeps the server's snapshot up to date.
// For now the newer snapshot wins. Proper conflict resolution comes later.
import { api } from '../lib/api.js'
import { useStore } from './store.js'

const SAVE_DELAY_MS = 800 // wait for a pause in typing
const RETRY_DELAY_MS = 5000

/**
 * Loads the server snapshot, then saves local changes as they happen.
 * onStatus receives 'saving', 'saved' or 'offline'.
 * Returns a function that stops syncing.
 */
export function startServerSync(token, { onStatus, onUnauthorized }) {
  let stopped = false
  let busy = false
  let timer = null
  let hasLoaded = false
  let savedAt = 0 // meta.updatedAt of the snapshot the server has

  const localUpdatedAt = () => useStore.getState().state.meta.updatedAt

  function schedule(delay) {
    clearTimeout(timer)
    timer = setTimeout(sync, delay)
  }

  // Must succeed once before we save, so we never overwrite newer work unseen.
  async function load() {
    const { state: remote } = await api('/state', { token })
    if (stopped) return

    savedAt = remote?.meta.updatedAt ?? 0
    if (savedAt > localUpdatedAt()) {
      useStore.getState().openSession({ state: remote })
    }
    hasLoaded = true
  }

  async function save() {
    const { state } = useStore.getState()
    if (state.meta.updatedAt === savedAt) return

    onStatus('saving')
    await api('/state', { method: 'PUT', body: { state }, token })
    savedAt = state.meta.updatedAt
  }

  async function sync() {
    if (busy || stopped) return
    busy = true
    try {
      if (!hasLoaded) await load()
      if (stopped) return
      await save()
      if (stopped) return

      // Something may have changed while we were saving.
      if (localUpdatedAt() !== savedAt) schedule(SAVE_DELAY_MS)
      else onStatus('saved')
    } catch (error) {
      if (stopped) return
      if (error.status === 401) {
        onUnauthorized()
      } else {
        console.warn('Sync failed, will retry', error.message)
        onStatus('offline')
        schedule(RETRY_DELAY_MS)
      }
    } finally {
      busy = false
    }
  }

  const unsubscribe = useStore.subscribe(() => {
    if (localUpdatedAt() !== savedAt) schedule(SAVE_DELAY_MS)
  })
  const syncNow = () => schedule(0)
  window.addEventListener('online', syncNow)
  sync()

  return () => {
    stopped = true
    clearTimeout(timer)
    unsubscribe()
    window.removeEventListener('online', syncNow)
  }
}
