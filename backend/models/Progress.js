const mongoose = require('mongoose')

const progressSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  videoId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },
  watchedDuration: {
    type: Number, // in seconds
    default: 0
  },
  totalDuration: {
    type: Number, // in seconds
    default: 0
  },
  isCompleted: {
    type: Boolean,
    default: false
  },
  lastPosition: {
    type: Number, // Last playback position in seconds
    default: 0
  },
  completedAt: {
    type: Date
  }
}, {
  timestamps: true
})

// Compound index
progressSchema.index({ user: 1, course: 1, videoId: 1 }, { unique: true })

module.exports = mongoose.model('Progress', progressSchema)

