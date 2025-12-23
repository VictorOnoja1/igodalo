const express = require('express')
const Progress = require('../models/Progress')
const Enrollment = require('../models/Enrollment')
const Course = require('../models/Course')
const { auth } = require('../middleware/auth')

const router = express.Router()

// @route   POST /api/progress/update
// @desc    Update video progress
// @access  Private
router.post('/update', auth, async (req, res) => {
  try {
    const { courseId, videoId, watchedDuration, totalDuration, lastPosition } = req.body

    // Check enrollment
    const enrollment = await Enrollment.findOne({
      user: req.userId,
      course: courseId,
      status: { $in: ['active', 'completed'] }
    })

    if (!enrollment) {
      return res.status(403).json({ message: 'Not enrolled in this course' })
    }

    // Update or create progress
    const isCompleted = watchedDuration >= totalDuration * 0.9 // 90% watched = complete

    const progress = await Progress.findOneAndUpdate(
      { user: req.userId, course: courseId, videoId },
      {
        watchedDuration,
        totalDuration,
        lastPosition,
        isCompleted,
        completedAt: isCompleted ? new Date() : undefined
      },
      { upsert: true, new: true }
    )

    // Update enrollment completed videos if video is complete
    if (isCompleted) {
      const alreadyCompleted = enrollment.completedVideos.some(
        v => v.videoId.toString() === videoId
      )

      if (!alreadyCompleted) {
        enrollment.completedVideos.push({
          videoId,
          completedAt: new Date(),
          watchTime: watchedDuration
        })

        // Get course to calculate total progress
        const course = await Course.findById(courseId)
        await enrollment.updateProgress(course.totalVideos)
      }
    }

    // Update last accessed
    enrollment.lastAccessedAt = new Date()
    await enrollment.save()

    res.json({ 
      progress,
      enrollmentProgress: enrollment.progress,
      completedVideos: enrollment.completedVideos.length
    })
  } catch (error) {
    res.status(500).json({ message: 'Error updating progress', error: error.message })
  }
})

// @route   GET /api/progress/:courseId
// @desc    Get course progress
// @access  Private
router.get('/:courseId', auth, async (req, res) => {
  try {
    const progress = await Progress.find({
      user: req.userId,
      course: req.params.courseId
    })

    const enrollment = await Enrollment.findOne({
      user: req.userId,
      course: req.params.courseId
    })

    res.json({ 
      progress,
      enrollmentProgress: enrollment?.progress || 0,
      completedVideos: enrollment?.completedVideos || []
    })
  } catch (error) {
    res.status(500).json({ message: 'Error fetching progress', error: error.message })
  }
})

// @route   GET /api/progress/:courseId/video/:videoId
// @desc    Get specific video progress
// @access  Private
router.get('/:courseId/video/:videoId', auth, async (req, res) => {
  try {
    const progress = await Progress.findOne({
      user: req.userId,
      course: req.params.courseId,
      videoId: req.params.videoId
    })

    res.json({ progress })
  } catch (error) {
    res.status(500).json({ message: 'Error fetching video progress', error: error.message })
  }
})

module.exports = router

