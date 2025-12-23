import { Link } from 'react-router-dom'

export default function AdminDashboard() {
  const stats = [
    { title: 'Total Students', value: '1,234', icon: '👥', change: '+12%' },
    { title: 'Total Courses', value: '8', icon: '📚', change: '+2' },
    { title: 'Active Enrollments', value: '456', icon: '📝', change: '+23%' },
    { title: 'Revenue', value: '₦2.5M', icon: '💰', change: '+18%' }
  ]

  const recentEnrollments = [
    { id: 1, student: 'John Doe', course: 'Forex Trading for Beginners', date: '2024-12-20', status: 'active' },
    { id: 2, student: 'Jane Smith', course: 'Technical Analysis', date: '2024-12-19', status: 'active' },
    { id: 3, student: 'Mike Johnson', course: 'Risk Management', date: '2024-12-18', status: 'completed' },
    { id: 4, student: 'Sarah Williams', course: 'Forex Trading for Beginners', date: '2024-12-17', status: 'active' }
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-display font-bold text-white">Admin Dashboard</h1>
        <p className="text-white/50 mt-1">Welcome back! Here's what's happening.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white/5 border border-white/10 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">{stat.icon}</span>
              <span className="text-green-400 text-sm font-medium">{stat.change}</span>
            </div>
            <div className="text-2xl font-display font-bold text-white">{stat.value}</div>
            <div className="text-white/50 text-sm mt-1">{stat.title}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-4">
        <Link
          to="/admin/courses"
          className="flex items-center gap-4 p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-forex-gold/30 transition-all"
        >
          <div className="w-12 h-12 bg-forex-gold/20 rounded-xl flex items-center justify-center text-2xl">
            ➕
          </div>
          <div>
            <h3 className="text-white font-semibold">Create Course</h3>
            <p className="text-white/50 text-sm">Add a new course</p>
          </div>
        </Link>
        <Link
          to="/admin/users"
          className="flex items-center gap-4 p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-forex-gold/30 transition-all"
        >
          <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center text-2xl">
            👥
          </div>
          <div>
            <h3 className="text-white font-semibold">Manage Users</h3>
            <p className="text-white/50 text-sm">View all students</p>
          </div>
        </Link>
        <Link
          to="/admin/courses"
          className="flex items-center gap-4 p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-forex-gold/30 transition-all"
        >
          <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center text-2xl">
            📊
          </div>
          <div>
            <h3 className="text-white font-semibold">View Reports</h3>
            <p className="text-white/50 text-sm">Analytics & insights</p>
          </div>
        </Link>
      </div>

      {/* Recent Enrollments */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Recent Enrollments</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-white/50 text-sm border-b border-white/10">
                <th className="pb-3 font-medium">Student</th>
                <th className="pb-3 font-medium">Course</th>
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {recentEnrollments.map((enrollment) => (
                <tr key={enrollment.id} className="text-sm">
                  <td className="py-3 text-white">{enrollment.student}</td>
                  <td className="py-3 text-white/70">{enrollment.course}</td>
                  <td className="py-3 text-white/50">{enrollment.date}</td>
                  <td className="py-3">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      enrollment.status === 'active' 
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {enrollment.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
