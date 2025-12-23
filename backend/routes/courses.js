const express = require('express')
const Course = require('../models/Course')
const Enrollment = require('../models/Enrollment')
const { auth, optionalAuth } = require('../middleware/auth')

const router = express.Router()

// @route   GET /api/courses
// @desc    Get all published courses
// @access  Public
router.get('/', optionalAuth, async (req, res) => {
  try {
    const { category, courseType, search } = req.query
    
    const filter = { isPublished: true }
    
    if (category) filter.category = category
    if (courseType) filter.courseType = courseType
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ]
    }

    const courses = await Course.find(filter)
      .select('-modules.videos.videoUrl') // Don't expose video URLs
      .populate('instructor', 'firstName lastName')
      .sort({ createdAt: -1 })

    res.json({ courses })
  } catch (error) {
    res.status(500).json({ message: 'Error fetching courses', error: error.message })
  }
})

// @route   GET /api/courses/:slug
// @desc    Get single course by slug
// @access  Public (limited) / Private (full)
router.get('/:slug', optionalAuth, async (req, res) => {
  try {
    const course = await Course.findOne({ slug: req.params.slug, isPublished: true })
      .populate('instructor', 'firstName lastName avatar')

    if (!course) {
      return res.status(404).json({ message: 'Course not found' })
    }

    // Check if user is enrolled
    let isEnrolled = false
    let enrollment = null
    
    if (req.user) {
      enrollment = await Enrollment.findOne({
        user: req.userId,
        course: course._id,
        status: { $in: ['active', 'completed'] }
      })
      isEnrolled = !!enrollment
    }

    // If not enrolled, hide video URLs
    const courseData = course.toObject()
    if (!isEnrolled) {
      courseData.modules = courseData.modules.map(module => ({
        ...module,
        videos: module.videos.map(video => ({
          ...video,
          videoUrl: video.isFree ? video.videoUrl : null
        }))
      }))
    }

    res.json({ 
      course: courseData, 
      isEnrolled,
      enrollment 
    })
  } catch (error) {
    res.status(500).json({ message: 'Error fetching course', error: error.message })
  }
})

// @route   GET /api/courses/:slug/content
// @desc    Get course content (for enrolled students)
// @access  Private
router.get('/:slug/content', auth, async (req, res) => {
  try {
    const course = await Course.findOne({ slug: req.params.slug })
      .populate('instructor', 'firstName lastName avatar')

    if (!course) {
      return res.status(404).json({ message: 'Course not found' })
    }

    // Check enrollment
    const enrollment = await Enrollment.findOne({
      user: req.userId,
      course: course._id,
      status: { $in: ['active', 'completed'] }
    })

    if (!enrollment) {
      return res.status(403).json({ message: 'You are not enrolled in this course' })
    }

    res.json({ course, enrollment })
  } catch (error) {
    res.status(500).json({ message: 'Error fetching course content', error: error.message })
  }
})

// @route   GET /api/courses/types/cohort
// @desc    Get cohort courses
// @access  Public
router.get('/types/cohort', async (req, res) => {
  try {
    const courses = await Course.find({ 
      isPublished: true, 
      courseType: 'cohort',
      cohortStartDate: { $gte: new Date() }
    })
    .select('-modules.videos.videoUrl')
    .sort({ cohortStartDate: 1 })

    res.json({ courses })
  } catch (error) {
    res.status(500).json({ message: 'Error fetching cohort courses', error: error.message })
  }
})

// @route   GET /api/courses/types/mentorship
// @desc    Get mentorship programs
// @access  Public
router.get('/types/mentorship', async (req, res) => {
  try {
    const courses = await Course.find({ 
      isPublished: true, 
      courseType: 'mentorship'
    })
    .select('-modules.videos.videoUrl')
    .sort({ createdAt: -1 })

    res.json({ courses })
  } catch (error) {
    res.status(500).json({ message: 'Error fetching mentorship programs', error: error.message })
  }
})

module.exports = router

