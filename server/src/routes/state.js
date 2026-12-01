import { Router } from 'express'
import { requireAuth } from '../middleware/requireAuth.js'
import { Snapshot } from '../models/Snapshot.js'

const router = Router()

// Every route below only ever touches the logged-in user's own snapshot.
router.use(requireAuth)

function looksLikeState(state) {
  return (
    Array.isArray(state?.widgets) &&
    Number.isInteger(state.meta?.version) &&
    Number.isFinite(state.meta?.updatedAt)
  )
}

router.get('/', async (req, res) => {
  const snapshot = await Snapshot.findOne({ userId: req.userId }).lean()
  res.json({ state: snapshot?.state ?? null })
})

router.put('/', async (req, res) => {
  const state = req.body?.state

  if (!looksLikeState(state)) {
    return res.status(400).json({ error: 'Invalid state' })
  }

  // upsert: create the snapshot the first time, overwrite it after that.
  await Snapshot.updateOne({ userId: req.userId }, { state }, { upsert: true })
  res.json({ ok: true, version: state.meta.version })
})

export default router
