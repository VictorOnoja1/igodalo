// Script to create the first admin user
// Run: node scripts/createAdmin.js

const mongoose = require('mongoose')
const User = require('../models/User')
require('dotenv').config()

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/doxafx-academy')
    console.log('Connected to MongoDB')

    // Check if admin exists
    const existingAdmin = await User.findOne({ role: 'admin' })
    if (existingAdmin) {
      console.log('Admin already exists:', existingAdmin.email)
      process.exit(0)
    }

    // Create admin
    const admin = new User({
      firstName: 'Admin',
      lastName: 'User',
      email: 'admin@doxafx.com',
      password: 'admin123', // Change this!
      role: 'admin'
    })

    await admin.save()
    console.log('✅ Admin created successfully!')
    console.log('Email: admin@doxafx.com')
    console.log('Password: admin123')
    console.log('\n⚠️  Please change the password after first login!')

  } catch (error) {
    console.error('Error:', error.message)
  } finally {
    await mongoose.disconnect()
    process.exit(0)
  }
}

createAdmin()

