import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth API
export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (data) => api.post('/auth/register', data),
  getMe: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/update-profile', data),
  changePassword: (data) => api.put('/auth/change-password', data)
}

// Courses API
export const coursesAPI = {
  getAll: (params) => api.get('/courses', { params }),
  getBySlug: (slug) => api.get(`/courses/${slug}`),
  getContent: (slug) => api.get(`/courses/${slug}/content`),
  getCohortCourses: () => api.get('/courses/types/cohort'),
  getMentorshipCourses: () => api.get('/courses/types/mentorship')
}

// Admin API
export const adminAPI = {
  // Stats
  getStats: () => api.get('/admin/stats'),
  
  // Courses
  getCourses: () => api.get('/admin/courses'),
  createCourse: (data) => api.post('/admin/courses', data),
  updateCourse: (id, data) => api.put(`/admin/courses/${id}`, data),
  deleteCourse: (id) => api.delete(`/admin/courses/${id}`),
  togglePublish: (id) => api.put(`/admin/courses/${id}/publish`),
  uploadThumbnail: (id, formData) => api.post(`/admin/courses/${id}/thumbnail`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  
  // Modules
  addModule: (courseId, data) => api.post(`/admin/courses/${courseId}/modules`, data),
  updateModule: (courseId, moduleId, data) => api.put(`/admin/courses/${courseId}/modules/${moduleId}`, data),
  deleteModule: (courseId, moduleId) => api.delete(`/admin/courses/${courseId}/modules/${moduleId}`),
  
  // Videos
  addVideo: (courseId, moduleId, formData) => api.post(
    `/admin/courses/${courseId}/modules/${moduleId}/videos`,
    formData,
    { headers: { 'Content-Type': 'multipart/form-data' } }
  ),
  updateVideo: (courseId, moduleId, videoId, data) => 
    api.put(`/admin/courses/${courseId}/modules/${moduleId}/videos/${videoId}`, data),
  deleteVideo: (courseId, moduleId, videoId) => 
    api.delete(`/admin/courses/${courseId}/modules/${moduleId}/videos/${videoId}`)
}

// Enrollments API
export const enrollmentsAPI = {
  getMy: () => api.get('/enrollments/my'),
  enroll: (courseId, data) => api.post(`/enrollments/${courseId}`, data),
  getOne: (id) => api.get(`/enrollments/${id}`)
}

// Progress API
export const progressAPI = {
  markVideoComplete: (enrollmentId, videoId, watchTime) => 
    api.post(`/progress/${enrollmentId}/video/${videoId}`, { watchTime }),
  getProgress: (enrollmentId) => api.get(`/progress/${enrollmentId}`)
}

export default api

