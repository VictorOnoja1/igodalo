const express = require('express')
const Enrollment = require('../models/Enrollment')
const Course = require('../models/Course')
const { auth } = require('../middleware/auth')

const router = express.Router()

// @route   POST /api/enrollments
// @desc    Enroll in a course
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const { courseId, enrollmentType, paymentReference, cohortBatch } = req.body

    // Check if course exists
    const course = await Course.findById(courseId)
    if (!course) {
      return res.status(404).json({ message: 'Course not found' })
    }

    // Check if already enrolled
    const existingEnrollment = await Enrollment.findOne({
      user: req.userId,
      course: courseId
    })

    if (existingEnrollment) {
      return res.status(400).json({ message: 'Already enrolled in this course' })
    }

    // Check max students for cohort
    if (course.courseType === 'cohort' && course.maxStudents > 0) {
      const enrolledCount = await Enrollment.countDocuments({
        course: courseId,
        status: { $in: ['active', 'completed'] }
      })
      
      if (enrolledCount >= course.maxStudents) {
        return res.status(400).json({ message: 'This cohort is full' })
      }
    }

    // Create enrollment
    const enrollment = new Enrollment({
      user: req.userId,
      course: courseId,
      enrollmentType: enrollmentType || course.courseType,
      cohortBatch,
      paymentReference,
      // For demo, auto-activate. In production, verify payment first
      status: 'active',
      paymentStatus: 'paid',
      amountPaid: course.discountPrice || course.price
    })

    await enrollment.save()

    // Update course enrolled count
    await Course.findByIdAndUpdate(courseId, { $inc: { enrolledCount: 1 } })

    res.status(201).json({ 
      message: 'Successfully enrolled', 
      enrollment 
    })
  } catch (error) {
    console.error('Enrollment error:', error)
    res.status(500).json({ message: 'Error enrolling in course', error: error.message })
  }
})

// @route   GET /api/enrollments
// @desc    Get user's enrollments
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ user: req.userId })
      .populate({
        path: 'course',
        select: 'title slug thumbnail totalVideos totalDuration category courseType'
      })
      .sort({ createdAt: -1 })

    res.json({ enrollments })
  } catch (error) {
    res.status(500).json({ message: 'Error fetching enrollments', error: error.message })
  }
})

// @route   GET /api/enrollments/:courseId
// @desc    Get specific enrollment
// @access  Private
router.get('/:courseId', auth, async (req, res) => {
  try {
    const enrollment = await Enrollment.findOne({
      user: req.userId,
      course: req.params.courseId
    }).populate('course')

    if (!enrollment) {
      return res.status(404).json({ message: 'Enrollment not found' })
    }

    res.json({ enrollment })
  } catch (error) {
    res.status(500).json({ message: 'Error fetching enrollment', error: error.message })
  }
})

// @route   POST /api/enrollments/mentorship
// @desc    Enroll in mentorship program
// @access  Private
router.post('/mentorship', auth, async (req, res) => {
  try {
    const { courseId, preferredSchedule, paymentReference } = req.body

    const course = await Course.findById(courseId)
    if (!course || course.courseType !== 'mentorship') {
      return res.status(404).json({ message: 'Mentorship program not found' })
    }

    // Check existing enrollment
    const existing = await Enrollment.findOne({
      user: req.userId,
      course: courseId
    })

    if (existing) {
      return res.status(400).json({ message: 'Already enrolled in this program' })
    }

    const enrollment = new Enrollment({
      user: req.userId,
      course: courseId,
      enrollmentType: 'mentorship',
      paymentReference,
      status: 'active',
      paymentStatus: 'paid',
      amountPaid: course.discountPrice || course.price,
      mentorshipSchedule: preferredSchedule || []
    })

    await enrollment.save()
    await Course.findByIdAndUpdate(courseId, { $inc: { enrolledCount: 1 } })

    res.status(201).json({ 
      message: 'Successfully enrolled in mentorship program', 
      enrollment 
    })
  } catch (error) {
    res.status(500).json({ message: 'Error enrolling in mentorship', error: error.message })
  }
})

module.exports = router

