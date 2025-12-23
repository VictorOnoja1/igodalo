const mongoose = require('mongoose')

const videoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ''
  },
  videoUrl: {
    type: String,
    required: true
  },
  publicId: {
    type: String // For Cloudinary
  },
  duration: {
    type: Number, // Duration in seconds
    default: 0
  },
  order: {
    type: Number,
    default: 0
  },
  isFree: {
    type: Boolean,
    default: false
  }
}, { timestamps: true })

const moduleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ''
  },
  order: {
    type: Number,
    default: 0
  },
  videos: [videoSchema]
}, { timestamps: true })

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Course title is required'],
    trim: true
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true
  },
  description: {
    type: String,
    required: [true, 'Course description is required']
  },
  shortDescription: {
    type: String,
    maxlength: 200
  },
  thumbnail: {
    type: String,
    default: ''
  },
  price: {
    type: Number,
    required: true,
    default: 0
  },
  discountPrice: {
    type: Number,
    default: 0
  },
  category: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced', 'mentorship'],
    default: 'beginner'
  },
  courseType: {
    type: String,
    enum: ['cohort', 'self-paced', 'mentorship'],
    default: 'self-paced'
  },
  // For cohort courses
  cohortStartDate: {
    type: Date
  },
  cohortEndDate: {
    type: Date
  },
  maxStudents: {
    type: Number,
    default: 0 // 0 means unlimited
  },
  // For mentorship
  mentorshipDuration: {
    type: String // e.g., "4 weeks", "3 months"
  },
  mentorshipSessions: {
    type: Number // Number of 1-on-1 sessions
  },
  modules: [moduleSchema],
  instructor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  isPublished: {
    type: Boolean,
    default: false
  },
  totalDuration: {
    type: Number, // Total duration in minutes
    default: 0
  },
  totalVideos: {
    type: Number,
    default: 0
  },
  enrolledCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
})

// Generate slug before saving
courseSchema.pre('save', function(next) {
  if (this.isModified('title')) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }
  
  // Calculate totals
  let totalVideos = 0
  let totalDuration = 0
  
  this.modules.forEach(module => {
    totalVideos += module.videos.length
    module.videos.forEach(video => {
      totalDuration += video.duration || 0
    })
  })
  
  this.totalVideos = totalVideos
  this.totalDuration = Math.round(totalDuration / 60) // Convert to minutes
  
  next()
})

module.exports = mongoose.model('Course', courseSchema)

