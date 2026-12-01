import { useState } from 'react'
import Button from '../components/Button.jsx'
import { api } from '../lib/api.js'

const INPUT_STYLE = 'mt-1 block w-full rounded border border-slate-300 p-2'

export default function LoginPage({ onLogin }) {
  const [isRegistering, setIsRegistering] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSending, setIsSending] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setIsSending(true)
    try {
      const path = isRegistering ? '/auth/register' : '/auth/login'
      onLogin(await api(path, { method: 'POST', body: { email, password } }))
    } catch (requestError) {
      setError(requestError.message)
      setIsSending(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4 text-slate-900">
      <form
        className="w-full max-w-sm space-y-4 rounded-lg bg-white p-6 shadow-sm"
        onSubmit={handleSubmit}
      >
        <div>
          <h1 className="text-2xl font-bold">StateSync</h1>
          <p className="text-sm text-slate-500">Websites that resume themselves.</p>
        </div>

        <label className="block text-sm">
          Email
          <input
            className={INPUT_STYLE}
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>

        <label className="block text-sm">
          Password
          <input
            className={INPUT_STYLE}
            type="password"
            autoComplete={isRegistering ? 'new-password' : 'current-password'}
            required
            minLength={isRegistering ? 8 : undefined}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>

        {error && (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}

        <Button type="submit" variant="primary" className="w-full" disabled={isSending}>
          {isRegistering ? 'Create account' : 'Log in'}
        </Button>

        <button
          type="button"
          className="w-full text-sm text-indigo-700 underline"
          onClick={() => {
            setIsRegistering(!isRegistering)
            setError('')
          }}
        >
          {isRegistering ? 'I already have an account' : 'Create a new account'}
        </button>
      </form>
    </div>
  )
}
