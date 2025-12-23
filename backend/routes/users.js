const express = require('express')
const User = require('../models/User')
const Enrollment = require('../models/Enrollment')
const { auth, isAdmin } = require('../middleware/auth')

const router = express.Router()

// @route   GET /api/users
// @desc    Get all users (admin only)
// @access  Admin
router.get('/', auth, isAdmin, async (req, res) => {
  try {
    const { role, search, page = 1, limit = 20 } = req.query
    
    const filter = {}
    if (role) filter.role = role
    if (search) {
      filter.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ]
    }

    const users = await User.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit))

    const total = await User.countDocuments(filter)

    res.json({ 
      users, 
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users', error: error.message })
  }
})

// @route   GET /api/users/:id
// @desc    Get user by ID (admin only)
// @access  Admin
router.get('/:id', auth, isAdmin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    // Get user's enrollments
    const enrollments = await Enrollment.find({ user: req.params.id })
      .populate('course', 'title slug thumbnail')

    res.json({ user, enrollments })
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user', error: error.message })
  }
})

// @route   PUT /api/users/:id
// @desc    Update user (admin only)
// @access  Admin
router.put('/:id', auth, isAdmin, async (req, res) => {
  try {
    const { firstName, lastName, phone, role, isActive } = req.body
    
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { firstName, lastName, phone, role, isActive },
      { new: true }
    )

    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    res.json({ message: 'User updated', user })
  } catch (error) {
    res.status(500).json({ message: 'Error updating user', error: error.message })
  }
})

// @route   DELETE /api/users/:id
// @desc    Delete user (admin only)
// @access  Admin
router.delete('/:id', auth, isAdmin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    // Prevent deleting yourself
    if (user._id.toString() === req.userId.toString()) {
      return res.status(400).json({ message: 'Cannot delete your own account' })
    }

    await user.deleteOne()
    
    // Also delete user's enrollments
    await Enrollment.deleteMany({ user: req.params.id })

    res.json({ message: 'User deleted' })
  } catch (error) {
    res.status(500).json({ message: 'Error deleting user', error: error.message })
  }
})

// @route   POST /api/users/create-admin
// @desc    Create an admin user (first admin or by existing admin)
// @access  Admin or First Setup
router.post('/create-admin', async (req, res) => {
  try {
    const { firstName, lastName, email, password, secretKey } = req.body

    // Check if any admin exists
    const adminExists = await User.findOne({ role: 'admin' })
    
    // If admin exists, require authentication
    if (adminExists) {
      // Verify secret key for creating additional admins
      if (secretKey !== process.env.ADMIN_SECRET_KEY) {
        return res.status(403).json({ message: 'Invalid secret key' })
      }
    }

    // Check if email exists
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ message: 'Email already exists' })
    }

    const admin = new User({
      firstName,
      lastName,
      email,
      password,
      role: 'admin'
    })

    await admin.save()

    res.status(201).json({ message: 'Admin created successfully', admin })
  } catch (error) {
    res.status(500).json({ message: 'Error creating admin', error: error.message })
  }
})

module.exports = router

