import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

// Layouts
import Layout from './components/Layout'
import DashboardLayout from './components/DashboardLayout'
import AdminLayout from './components/AdminLayout'

// Public Pages
import Home from './pages/Home'
import About from './pages/About'
import Courses from './pages/Courses'
import SingleCourse from './pages/SingleCourse'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Register from './pages/Register'

// Dashboard Pages
import DashboardHome from './pages/dashboard/DashboardHome'
import MyCourses from './pages/dashboard/MyCourses'
import CoursePlayer from './pages/dashboard/CoursePlayer'
import Profile from './pages/dashboard/Profile'

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard'
import ManageCourses from './pages/admin/ManageCourses'
import ManageUsers from './pages/admin/ManageUsers'

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="courses" element={<Courses />} />
          <Route path="courses/:id" element={<SingleCourse />} />
          <Route path="contact" element={<Contact />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>

        {/* Dashboard Routes (Student) */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="courses" element={<MyCourses />} />
          <Route path="profile" element={<Profile />} />
        </Route>
        
        {/* Course Player (Full Screen) */}
        <Route path="/dashboard/course/:courseId" element={<CoursePlayer />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="courses" element={<ManageCourses />} />
          <Route path="users" element={<ManageUsers />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
