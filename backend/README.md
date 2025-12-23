# DoxaFX Academy - Backend API

## Quick Start

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Set Up Environment Variables
Create a `.env` file in the backend folder:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/doxafx-academy

# JWT Secret (use a strong random string)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Cloudinary (optional - for video uploads)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Server
PORT=5000
NODE_ENV=development

# Frontend URL
FRONTEND_URL=http://localhost:5173

# Admin Secret Key (for creating additional admins)
ADMIN_SECRET_KEY=your-admin-secret-key
```

### 3. Set Up MongoDB
- Install MongoDB locally OR
- Use MongoDB Atlas (cloud) - create a free cluster at https://mongodb.com/atlas

### 4. Create First Admin
```bash
node scripts/createAdmin.js
```

Default credentials:
- Email: admin@doxafx.com
- Password: admin123

### 5. Start the Server
```bash
# Development
npm run dev

# Production
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/update-profile` - Update profile
- `PUT /api/auth/change-password` - Change password

### Courses (Public)
- `GET /api/courses` - Get all published courses
- `GET /api/courses/:slug` - Get single course
- `GET /api/courses/:slug/content` - Get course content (enrolled users)

### Enrollments
- `POST /api/enrollments` - Enroll in course
- `GET /api/enrollments` - Get user's enrollments
- `POST /api/enrollments/mentorship` - Enroll in mentorship

### Progress
- `POST /api/progress/update` - Update video progress
- `GET /api/progress/:courseId` - Get course progress

### Admin
- `GET /api/admin/stats` - Dashboard stats
- `GET /api/admin/courses` - All courses
- `POST /api/admin/courses` - Create course
- `PUT /api/admin/courses/:id` - Update course
- `DELETE /api/admin/courses/:id` - Delete course
- `POST /api/admin/courses/:id/modules` - Add module
- `POST /api/admin/courses/:courseId/modules/:moduleId/videos` - Upload video

### Users (Admin)
- `GET /api/users` - Get all users
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Video Upload

Videos can be uploaded in two ways:

1. **File Upload** - Upload video files directly (uses Cloudinary if configured, otherwise local storage)
2. **URL** - Provide a video URL (YouTube, Vimeo, direct links)

### Cloudinary Setup (Recommended for Production)
1. Create account at https://cloudinary.com
2. Get your Cloud Name, API Key, and API Secret from Dashboard
3. Add to `.env` file

## Folder Structure
```
backend/
├── middleware/
│   ├── auth.js         # JWT authentication
│   └── upload.js       # File upload handling
├── models/
│   ├── User.js         # User model
│   ├── Course.js       # Course model
│   ├── Enrollment.js   # Enrollment model
│   └── Progress.js     # Progress tracking
├── routes/
│   ├── auth.js         # Auth routes
│   ├── courses.js      # Course routes
│   ├── enrollments.js  # Enrollment routes
│   ├── progress.js     # Progress routes
│   ├── users.js        # User management
│   └── admin.js        # Admin routes
├── scripts/
│   └── createAdmin.js  # Admin creation script
├── uploads/            # Local file storage
│   ├── videos/
│   └── images/
├── server.js           # Entry point
└── package.json
```

