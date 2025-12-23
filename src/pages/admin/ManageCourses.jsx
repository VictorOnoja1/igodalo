import { Link } from 'react-router-dom'

export default function ManageCourses() {
  const courses = [
    {
      id: 1,
      title: 'Forex Trading for Beginners',
      students: 156,
      modules: 7,
      status: 'published',
      price: '₦75,000'
    },
    {
      id: 2,
      title: 'Technical Analysis Mastery',
      students: 89,
      modules: 12,
      status: 'published',
      price: '₦100,000'
    },
    {
      id: 3,
      title: 'Advanced Trading Strategies',
      students: 0,
      modules: 8,
      status: 'draft',
      price: '₦150,000'
    }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">Manage Courses</h1>
          <p className="text-white/50 mt-1">Create and manage your courses</p>
        </div>
        <button className="px-5 py-2.5 bg-forex-gold text-forex-navy font-semibold rounded-lg hover:shadow-lg hover:shadow-forex-gold/25 transition-all">
          + Create Course
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden"
          >
            <div className="aspect-video bg-gradient-to-br from-forex-gold/20 to-forex-teal/20 relative">
              <div className="absolute inset-0 flex items-center justify-center text-4xl">📚</div>
              <div className={`absolute top-3 right-3 px-2 py-1 text-xs font-medium rounded ${
                course.status === 'published' 
                  ? 'bg-green-500/20 text-green-400'
                  : 'bg-yellow-500/20 text-yellow-400'
              }`}>
                {course.status}
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-semibold text-white mb-3">{course.title}</h3>
              
              <div className="flex items-center gap-4 text-sm text-white/50 mb-4">
                <span>👥 {course.students} students</span>
                <span>📖 {course.modules} modules</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-forex-gold font-semibold">{course.price}</span>
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 bg-white/10 text-white text-sm rounded-lg hover:bg-white/20 transition-all">
                    Edit
                  </button>
                  <button className="px-3 py-1.5 bg-red-500/20 text-red-400 text-sm rounded-lg hover:bg-red-500/30 transition-all">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
