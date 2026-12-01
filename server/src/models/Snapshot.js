import mongoose from 'mongoose'

// One document per user, holding their latest working state.
const snapshotSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    state: { type: mongoose.Schema.Types.Mixed, required: true },
  },
  // minimize: false keeps empty objects such as `drafts: {}`.
  { timestamps: true, minimize: false },
)

export const Snapshot = mongoose.model('Snapshot', snapshotSchema)
