import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'

const { MONGO_URI, JWT_SECRET, PORT = 4000 } = process.env

// Fail early with a clear message instead of breaking on the first request.
if (!MONGO_URI || !JWT_SECRET) {
  console.error('Missing MONGO_URI or JWT_SECRET. Copy .env.example to .env and fill it in.')
  process.exit(1)
}

const app = express()

app.get('/health', (req, res) => res.json({ ok: true }))

await mongoose.connect(MONGO_URI)
console.log('Connected to MongoDB')

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`))
