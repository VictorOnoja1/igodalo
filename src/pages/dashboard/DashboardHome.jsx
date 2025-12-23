import { Link } from 'react-router-dom'

export default function DashboardHome() {
  const stats = [
    { icon: '📚', label: 'Enrolled Courses', value: '3', color: 'from-forex-gold/20 to-amber-500/20' },
    { icon: '▶️', label: 'In Progress', value: '2', color: 'from-blue-500/20 to-blue-600/20' },
    { icon: '✅', label: 'Completed', value: '1', color: 'from-green-500/20 to-green-600/20' },
    { icon: '🎖️', label: 'Certificates', value: '1', color: 'from-purple-500/20 to-purple-600/20' }
  ]

  const courses = [
    {
      id: 1,
      title: 'Forex Trading for Beginners',
      progress: 65,
      totalLessons: 24,
      completedLessons: 16,
      thumbnail: '/images/course-1.jpg'
    },
    {
      id: 2,
      title: 'Technical Analysis Mastery',
      progress: 30,
      totalLessons: 18,
      completedLessons: 5,
      thumbnail: '/images/course-2.jpg'
    },
    {
      id: 3,
      title: 'Risk Management Strategies',
      progress: 100,
      totalLessons: 12,
      completedLessons: 12,
      thumbnail: '/images/course-3.jpg'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-forex-gold/10 to-forex-teal/10 border border-white/10 rounded-2xl p-8">
        <h1 className="text-2xl font-display font-bold text-white mb-2">
          Welcome back, John! 👋
        </h1>
        <p className="text-white/60">
          Continue your learning journey. You're making great progress!
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`bg-gradient-to-br ${stat.color} border border-white/10 rounded-2xl p-5`}
          >
            <div className="text-2xl mb-2">{stat.icon}</div>
            <div className="text-2xl font-display font-bold text-white">{stat.value}</div>
            <div className="text-white/50 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Continue Learning */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Continue Learning</h2>
          <Link to="/dashboard/courses" className="text-forex-gold text-sm hover:underline">
            View All →
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {courses.map((course) => (
            <Link
              key={course.id}
              to={`/dashboard/course/${course.id}`}
              className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-forex-gold/30 transition-all group"
            >
              <div className="aspect-video bg-gradient-to-br from-forex-gold/20 to-forex-teal/20 relative">
                <div className="absolute inset-0 flex items-center justify-center text-4xl">📚</div>
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-14 h-14 bg-forex-gold rounded-full flex items-center justify-center">
                    <span className="text-2xl">▶</span>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-white font-medium mb-2">{course.title}</h3>
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-forex-gold rounded-full"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                  <span className="text-white/50 text-sm">{course.progress}%</span>
                </div>
                <p className="text-white/40 text-xs">
                  {course.completedLessons} of {course.totalLessons} lessons completed
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
