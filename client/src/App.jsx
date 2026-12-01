import { useCallback, useState } from 'react'
import { clearAuth, readAuth, saveAuth } from './lib/authStorage.js'
import LoginPage from './pages/LoginPage.jsx'
import Workspace from './pages/Workspace.jsx'

export default function App() {
  const [auth, setAuth] = useState(readAuth)

  function handleLogin(newAuth) {
    saveAuth(newAuth)
    setAuth(newAuth)
  }

  // The saved work stays in this browser, filed under the user's id.
  const handleLogout = useCallback(() => {
    clearAuth()
    setAuth(null)
  }, [])

  if (!auth) return <LoginPage onLogin={handleLogin} />

  // The key gives each user a completely fresh workspace.
  return <Workspace key={auth.user.id} auth={auth} onLogout={handleLogout} />
}
