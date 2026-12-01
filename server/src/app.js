import express from 'express'
import authRoutes from './routes/auth.js'
import stateRoutes from './routes/state.js'

export const app = express()

app.use(express.json({ limit: '1mb' }))

app.get('/health', (req, res) => res.json({ ok: true }))
app.use('/auth', authRoutes)
app.use('/state', stateRoutes)

// Express sends any error thrown in a route here.
app.use((error, req, res, next) => {
  // Errors such as invalid JSON already carry a 4xx status.
  const status = error.status ?? 500
  if (status >= 500) console.error(error)
  res.status(status).json({ error: status >= 500 ? 'Something went wrong' : error.message })
})
