const jwt = require('jsonwebtoken')
const User = require('../models/User')

// Verify JWT token
const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '')
    
    if (!token) {
      return res.status(401).json({ message: 'No token, authorization denied' })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret')
    const user = await User.findById(decoded.userId)

    if (!user) {
      return res.status(401).json({ message: 'User not found' })
    }

    if (!user.isActive) {
      return res.status(401).json({ message: 'Account is deactivated' })
    }

    req.user = user
    req.userId = user._id
    next()
  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' })
  }
}

// Check if user is admin
const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Admin only.' })
  }
  next()
}

// Optional auth - doesn't fail if no token
const optionalAuth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '')
    
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret')
      const user = await User.findById(decoded.userId)
      if (user && user.isActive) {
        req.user = user
        req.userId = user._id
      }
    }
    next()
  } catch (error) {
    next()
  }
}

module.exports = { auth, isAdmin, optionalAuth }

