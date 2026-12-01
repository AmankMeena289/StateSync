// A small wrapper around fetch for talking to our API.
const TIMEOUT_MS = 8000

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.status = status // 0 means the server could not be reached
  }
}

export async function api(path, { method = 'GET', body, token } = {}) {
  const headers = {}
  if (body) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`

  let response
  try {
    response = await fetch(`/api${path}`, {
      method,
      headers,
      body: body && JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
  } catch {
    throw new ApiError('Cannot reach the server', 0)
  }

  const data = await response.json().catch(() => null)
  if (!response.ok || !data) {
    throw new ApiError(data?.error ?? 'Cannot reach the server', response.status)
  }
  return data
}
