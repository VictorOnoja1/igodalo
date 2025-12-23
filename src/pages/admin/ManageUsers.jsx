export default function ManageUsers() {
  const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'student', courses: 3, joined: '2024-10-15' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'student', courses: 2, joined: '2024-11-20' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', role: 'student', courses: 1, joined: '2024-12-01' },
    { id: 4, name: 'Sarah Williams', email: 'sarah@example.com', role: 'admin', courses: 0, joined: '2024-09-10' },
    { id: 5, name: 'David Brown', email: 'david@example.com', role: 'student', courses: 4, joined: '2024-08-25' }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">Manage Users</h1>
          <p className="text-white/50 mt-1">View and manage all registered users</p>
        </div>
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Search users..."
            className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-forex-gold/50"
          />
          <select className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-forex-gold/50">
            <option value="">All Roles</option>
            <option value="student">Students</option>
            <option value="admin">Admins</option>
          </select>
        </div>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="text-left text-white/50 text-sm bg-white/5">
              <th className="p-4 font-medium">User</th>
              <th className="p-4 font-medium">Email</th>
              <th className="p-4 font-medium">Role</th>
              <th className="p-4 font-medium">Courses</th>
              <th className="p-4 font-medium">Joined</th>
              <th className="p-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {users.map((user) => (
              <tr key={user.id} className="text-sm hover:bg-white/5 transition-colors">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-forex-gold/20 rounded-full flex items-center justify-center text-sm font-medium text-forex-gold">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="text-white font-medium">{user.name}</span>
                  </div>
                </td>
                <td className="p-4 text-white/70">{user.email}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    user.role === 'admin'
                      ? 'bg-purple-500/20 text-purple-400'
                      : 'bg-forex-gold/20 text-forex-gold'
                  }`}>
                    {user.role}
                  </span>
                </td>
                <td className="p-4 text-white/70">{user.courses}</td>
                <td className="p-4 text-white/50">{user.joined}</td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <button className="px-3 py-1.5 bg-white/10 text-white text-xs rounded-lg hover:bg-white/20 transition-all">
                      View
                    </button>
                    <button className="px-3 py-1.5 bg-red-500/20 text-red-400 text-xs rounded-lg hover:bg-red-500/30 transition-all">
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
