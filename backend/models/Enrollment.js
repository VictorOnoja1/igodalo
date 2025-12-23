const mongoose = require('mongoose')

const enrollmentSchema = new mongoose.Schema({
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
  enrollmentType: {
    type: String,
    enum: ['cohort', 'self-paced', 'mentorship'],
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'active', 'completed', 'cancelled', 'expired'],
    default: 'pending'
  },
  // Payment info
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed', 'refunded'],
    default: 'pending'
  },
  paymentReference: {
    type: String
  },
  amountPaid: {
    type: Number,
    default: 0
  },
  // For cohort
  cohortBatch: {
    type: String // e.g., "January 2025 Cohort"
  },
  // For mentorship
  mentorshipSchedule: [{
    date: Date,
    time: String,
    status: {
      type: String,
      enum: ['scheduled', 'completed', 'cancelled', 'rescheduled'],
      default: 'scheduled'
    },
    notes: String
  }],
  mentorAssigned: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  // Progress tracking
  progress: {
    type: Number,
    default: 0, // Percentage 0-100
    min: 0,
    max: 100
  },
  completedVideos: [{
    videoId: mongoose.Schema.Types.ObjectId,
    completedAt: Date,
    watchTime: Number // in seconds
  }],
  lastAccessedAt: {
    type: Date
  },
  completedAt: {
    type: Date
  },
  // Access dates
  accessStartDate: {
    type: Date,
    default: Date.now
  },
  accessEndDate: {
    type: Date // null means lifetime access
  },
  // Certificate
  certificateIssued: {
    type: Boolean,
    default: false
  },
  certificateUrl: {
    type: String
  }
}, {
  timestamps: true
})

// Compound index to prevent duplicate enrollments
enrollmentSchema.index({ user: 1, course: 1 }, { unique: true })

// Update progress when video is completed
enrollmentSchema.methods.updateProgress = async function(totalVideos) {
  if (totalVideos > 0) {
    this.progress = Math.round((this.completedVideos.length / totalVideos) * 100)
    if (this.progress >= 100) {
      this.status = 'completed'
      this.completedAt = new Date()
    }
  }
  return this.save()
}

module.exports = mongoose.model('Enrollment', enrollmentSchema)

