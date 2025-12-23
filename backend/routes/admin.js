const express = require('express')
const Course = require('../models/Course')
const User = require('../models/User')
const Enrollment = require('../models/Enrollment')
const { auth, isAdmin } = require('../middleware/auth')
const { uploadVideo, uploadImage, deleteFromCloudinary } = require('../middleware/upload')

const router = express.Router()

// All routes require admin authentication
router.use(auth, isAdmin)

// ==================== COURSES ====================

// @route   GET /api/admin/courses
// @desc    Get all courses (including unpublished)
// @access  Admin
router.get('/courses', async (req, res) => {
  try {
    const courses = await Course.find()
      .populate('instructor', 'firstName lastName')
      .sort({ createdAt: -1 })

    res.json({ courses })
  } catch (error) {
    res.status(500).json({ message: 'Error fetching courses', error: error.message })
  }
})

// @route   POST /api/admin/courses
// @desc    Create a new course
// @access  Admin
router.post('/courses', async (req, res) => {
  try {
    const {
      title,
      description,
      shortDescription,
      price,
      discountPrice,
      category,
      courseType,
      cohortStartDate,
      cohortEndDate,
      maxStudents,
      mentorshipDuration,
      mentorshipSessions
    } = req.body

    const course = new Course({
      title,
      description,
      shortDescription,
      price,
      discountPrice,
      category,
      courseType,
      cohortStartDate,
      cohortEndDate,
      maxStudents,
      mentorshipDuration,
      mentorshipSessions,
      instructor: req.userId
    })

    await course.save()

    res.status(201).json({ message: 'Course created', course })
  } catch (error) {
    res.status(500).json({ message: 'Error creating course', error: error.message })
  }
})

// @route   PUT /api/admin/courses/:id
// @desc    Update a course
// @access  Admin
router.put('/courses/:id', async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )

    if (!course) {
      return res.status(404).json({ message: 'Course not found' })
    }

    res.json({ message: 'Course updated', course })
  } catch (error) {
    res.status(500).json({ message: 'Error updating course', error: error.message })
  }
})

// @route   DELETE /api/admin/courses/:id
// @desc    Delete a course
// @access  Admin
router.delete('/courses/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
    
    if (!course) {
      return res.status(404).json({ message: 'Course not found' })
    }

    // Delete all videos from Cloudinary
    for (const module of course.modules) {
      for (const video of module.videos) {
        if (video.publicId) {
          await deleteFromCloudinary(video.publicId, 'video')
        }
      }
    }

    await course.deleteOne()

    res.json({ message: 'Course deleted' })
  } catch (error) {
    res.status(500).json({ message: 'Error deleting course', error: error.message })
  }
})

// @route   PUT /api/admin/courses/:id/publish
// @desc    Publish/unpublish a course
// @access  Admin
router.put('/courses/:id/publish', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
    
    if (!course) {
      return res.status(404).json({ message: 'Course not found' })
    }

    course.isPublished = !course.isPublished
    await course.save()

    res.json({ 
      message: course.isPublished ? 'Course published' : 'Course unpublished',
      course 
    })
  } catch (error) {
    res.status(500).json({ message: 'Error updating course', error: error.message })
  }
})

// ==================== MODULES ====================

// @route   POST /api/admin/courses/:id/modules
// @desc    Add a module to course
// @access  Admin
router.post('/courses/:id/modules', async (req, res) => {
  try {
    const { title, description } = req.body
    
    const course = await Course.findById(req.params.id)
    if (!course) {
      return res.status(404).json({ message: 'Course not found' })
    }

    const order = course.modules.length
    course.modules.push({ title, description, order, videos: [] })
    await course.save()

    res.status(201).json({ message: 'Module added', course })
  } catch (error) {
    res.status(500).json({ message: 'Error adding module', error: error.message })
  }
})

// @route   PUT /api/admin/courses/:courseId/modules/:moduleId
// @desc    Update a module
// @access  Admin
router.put('/courses/:courseId/modules/:moduleId', async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId)
    if (!course) {
      return res.status(404).json({ message: 'Course not found' })
    }

    const module = course.modules.id(req.params.moduleId)
    if (!module) {
      return res.status(404).json({ message: 'Module not found' })
    }

    Object.assign(module, req.body)
    await course.save()

    res.json({ message: 'Module updated', course })
  } catch (error) {
    res.status(500).json({ message: 'Error updating module', error: error.message })
  }
})

// @route   DELETE /api/admin/courses/:courseId/modules/:moduleId
// @desc    Delete a module
// @access  Admin
router.delete('/courses/:courseId/modules/:moduleId', async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId)
    if (!course) {
      return res.status(404).json({ message: 'Course not found' })
    }

    const module = course.modules.id(req.params.moduleId)
    if (!module) {
      return res.status(404).json({ message: 'Module not found' })
    }

    // Delete all videos from Cloudinary
    for (const video of module.videos) {
      if (video.publicId) {
        await deleteFromCloudinary(video.publicId, 'video')
      }
    }

    module.deleteOne()
    await course.save()

    res.json({ message: 'Module deleted', course })
  } catch (error) {
    res.status(500).json({ message: 'Error deleting module', error: error.message })
  }
})

// ==================== VIDEOS ====================

// @route   POST /api/admin/courses/:courseId/modules/:moduleId/videos
// @desc    Upload video to module
// @access  Admin
router.post(
  '/courses/:courseId/modules/:moduleId/videos',
  uploadVideo.single('video'),
  async (req, res) => {
    try {
      const { title, description, isFree, duration } = req.body
      
      const course = await Course.findById(req.params.courseId)
      if (!course) {
        return res.status(404).json({ message: 'Course not found' })
      }

      const module = course.modules.id(req.params.moduleId)
      if (!module) {
        return res.status(404).json({ message: 'Module not found' })
      }

      // Get video URL from upload
      let videoUrl = ''
      let publicId = ''
      
      if (req.file) {
        videoUrl = req.file.path || req.file.location || `/uploads/videos/${req.file.filename}`
        publicId = req.file.filename || req.file.public_id
      } else if (req.body.videoUrl) {
        // Allow direct URL input (e.g., YouTube, Vimeo)
        videoUrl = req.body.videoUrl
      }

      if (!videoUrl) {
        return res.status(400).json({ message: 'Video file or URL is required' })
      }

      const order = module.videos.length
      module.videos.push({
        title,
        description,
        videoUrl,
        publicId,
        duration: parseInt(duration) || 0,
        isFree: isFree === 'true' || isFree === true,
        order
      })

      await course.save()

      res.status(201).json({ message: 'Video added', course })
    } catch (error) {
      res.status(500).json({ message: 'Error adding video', error: error.message })
    }
  }
)

// @route   PUT /api/admin/courses/:courseId/modules/:moduleId/videos/:videoId
// @desc    Update video details
// @access  Admin
router.put('/courses/:courseId/modules/:moduleId/videos/:videoId', async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId)
    if (!course) {
      return res.status(404).json({ message: 'Course not found' })
    }

    const module = course.modules.id(req.params.moduleId)
    if (!module) {
      return res.status(404).json({ message: 'Module not found' })
    }

    const video = module.videos.id(req.params.videoId)
    if (!video) {
      return res.status(404).json({ message: 'Video not found' })
    }

    Object.assign(video, req.body)
    await course.save()

    res.json({ message: 'Video updated', course })
  } catch (error) {
    res.status(500).json({ message: 'Error updating video', error: error.message })
  }
})

// @route   DELETE /api/admin/courses/:courseId/modules/:moduleId/videos/:videoId
// @desc    Delete a video
// @access  Admin
router.delete('/courses/:courseId/modules/:moduleId/videos/:videoId', async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId)
    if (!course) {
      return res.status(404).json({ message: 'Course not found' })
    }

    const module = course.modules.id(req.params.moduleId)
    if (!module) {
      return res.status(404).json({ message: 'Module not found' })
    }

    const video = module.videos.id(req.params.videoId)
    if (!video) {
      return res.status(404).json({ message: 'Video not found' })
    }

    // Delete from Cloudinary
    if (video.publicId) {
      await deleteFromCloudinary(video.publicId, 'video')
    }

    video.deleteOne()
    await course.save()

    res.json({ message: 'Video deleted', course })
  } catch (error) {
    res.status(500).json({ message: 'Error deleting video', error: error.message })
  }
})

// @route   POST /api/admin/courses/:id/thumbnail
// @desc    Upload course thumbnail
// @access  Admin
router.post(
  '/courses/:id/thumbnail',
  uploadImage.single('thumbnail'),
  async (req, res) => {
    try {
      const course = await Course.findById(req.params.id)
      if (!course) {
        return res.status(404).json({ message: 'Course not found' })
      }

      if (req.file) {
        course.thumbnail = req.file.path || req.file.location || `/uploads/images/${req.file.filename}`
      }

      await course.save()

      res.json({ message: 'Thumbnail updated', course })
    } catch (error) {
      res.status(500).json({ message: 'Error uploading thumbnail', error: error.message })
    }
  }
)

// ==================== STATS ====================

// @route   GET /api/admin/stats
// @desc    Get admin dashboard stats
// @access  Admin
router.get('/stats', async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'student' })
    const totalCourses = await Course.countDocuments()
    const publishedCourses = await Course.countDocuments({ isPublished: true })
    const totalEnrollments = await Enrollment.countDocuments()
    const activeEnrollments = await Enrollment.countDocuments({ status: 'active' })
    
    // Revenue
    const revenue = await Enrollment.aggregate([
      { $match: { paymentStatus: 'paid' } },
      { $group: { _id: null, total: { $sum: '$amountPaid' } } }
    ])

    // Recent enrollments
    const recentEnrollments = await Enrollment.find()
      .populate('user', 'firstName lastName email')
      .populate('course', 'title')
      .sort({ createdAt: -1 })
      .limit(10)

    res.json({
      stats: {
        totalUsers,
        totalCourses,
        publishedCourses,
        totalEnrollments,
        activeEnrollments,
        totalRevenue: revenue[0]?.total || 0
      },
      recentEnrollments
    })
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stats', error: error.message })
  }
})

module.exports = router

