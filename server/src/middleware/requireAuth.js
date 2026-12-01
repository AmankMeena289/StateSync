import jwt from 'jsonwebtoken'

// Reads "Authorization: Bearer <token>" and sets req.userId.
export function requireAuth(req, res, next) {
  const [scheme, token] = (req.headers.authorization ?? '').split(' ')

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ error: 'Please log in' })
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] })
    req.userId = payload.sub
  } catch {
    return res.status(401).json({ error: 'Your session has expired. Please log in again.' })
  }
  next()
}
