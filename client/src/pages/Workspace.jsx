import { useEffect, useState } from 'react'
import { startPersistence } from '../state/persistence.js'
import { startServerSync } from '../state/serverSync.js'
import DesignerPage from './DesignerPage.jsx'

// A logged-in user's session: restore their work, keep it saved, show the designer.
export default function Workspace({ auth, onLogout }) {
  const [syncStatus, setSyncStatus] = useState('loading')

  useEffect(() => {
    // Order matters: restore the local copy first, then compare it with the server.
    const stopPersistence = startPersistence(auth.user.id)
    const stopSync = startServerSync(auth.token, {
      onStatus: setSyncStatus,
      onUnauthorized: onLogout,
    })

    return () => {
      stopSync()
      stopPersistence()
    }
  }, [auth, onLogout])

  // Wait for the server's answer, so edits are not made on top of stale work.
  if (syncStatus === 'loading') {
    return <p className="p-8 text-slate-600">Loading your work…</p>
  }

  return <DesignerPage email={auth.user.email} syncStatus={syncStatus} onLogout={onLogout} />
}
