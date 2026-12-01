import bcrypt from 'bcrypt'
import { Router } from 'express'
import jwt from 'jsonwebtoken'
import { User } from '../models/User.js'

const router = Router()

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MIN_PASSWORD_LENGTH = 8
// bcrypt ignores everything after 72 bytes, so longer passwords are refused.
const MAX_PASSWORD_BYTES = 72

// Returns clean strings. Anything that is not a string becomes empty,
// which also stops query objects such as { "$ne": null } reaching MongoDB.
function readCredentials(body) {
  const { email, password } = body ?? {}
  return {
    email: typeof email === 'string' ? email.trim().toLowerCase() : '',
    password: typeof password === 'string' ? password : '',
  }
}

function createSession(user) {
  const token = jwt.sign({}, process.env.JWT_SECRET, {
    subject: user.id,
    expiresIn: '7d',
  })
  return { token, user: { id: user.id, email: user.email } }
}

router.post('/register', async (req, res) => {
  const { email, password } = readCredentials(req.body)

  if (!EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ error: 'Enter a valid email address' })
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    return res
      .status(400)
      .json({ error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters` })
  }
  if (Buffer.byteLength(password) > MAX_PASSWORD_BYTES) {
    return res.status(400).json({ error: 'Password is too long' })
  }

  const passwordHash = await bcrypt.hash(password, 12)

  try {
    const user = await User.create({ email, passwordHash })
    res.status(201).json(createSession(user))
  } catch (error) {
    // 11000 is MongoDB's "duplicate key" error.
    if (error.code !== 11000) throw error
    res.status(409).json({ error: 'That email is already registered' })
  }
})

router.post('/login', async (req, res) => {
  const { email, password } = readCredentials(req.body)

  const user = await User.findOne({ email })
  const passwordMatches = user && (await bcrypt.compare(password, user.passwordHash))

  // The same message for both cases, so nobody can probe which emails exist here.
  if (!passwordMatches) {
    return res.status(401).json({ error: 'Wrong email or password' })
  }
  res.json(createSession(user))
})

export default router
