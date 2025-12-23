import { Link } from 'react-router-dom'

export default function MyCourses() {
  const courses = [
    {
      id: 1,
      title: 'Forex Trading for Beginners',
      progress: 65,
      totalLessons: 24,
      completedLessons: 16,
      status: 'in-progress'
    },
    {
      id: 2,
      title: 'Technical Analysis Mastery',
      progress: 30,
      totalLessons: 18,
      completedLessons: 5,
      status: 'in-progress'
    },
    {
      id: 3,
      title: 'Risk Management Strategies',
      progress: 100,
      totalLessons: 12,
      completedLessons: 12,
      status: 'completed'
    }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">My Courses</h1>
          <p className="text-white/50 mt-1">Track your learning progress</p>
        </div>
        <Link
          to="/courses"
          className="px-5 py-2.5 bg-forex-gold text-forex-navy font-semibold rounded-lg hover:shadow-lg hover:shadow-forex-gold/25 transition-all"
        >
          Browse More
        </Link>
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
                course.status === 'completed' 
                  ? 'bg-green-500/20 text-green-400'
                  : 'bg-forex-gold/20 text-forex-gold'
              }`}>
                {course.status === 'completed' ? 'Completed' : 'In Progress'}
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-semibold text-white mb-3">{course.title}</h3>
              
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-white/50">Progress</span>
                  <span className="text-forex-gold font-medium">{course.progress}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-forex-gold to-forex-teal rounded-full"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-white/40 text-sm">
                  {course.completedLessons}/{course.totalLessons} lessons
                </span>
                <Link
                  to={`/dashboard/course/${course.id}`}
                  className="px-4 py-2 bg-forex-gold text-forex-navy text-sm font-semibold rounded-lg hover:shadow-lg transition-all"
                >
                  {course.progress === 100 ? 'Review' : 'Continue'}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
