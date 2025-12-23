import { useState } from 'react'

export default function Profile() {
  const [activeTab, setActiveTab] = useState('profile')
  const [user, setUser] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    phone: "+234 800 000 0000",
    experience: "beginner"
  })

  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: ''
  })

  const handleProfileUpdate = (e) => {
    e.preventDefault()
    alert('Profile updated successfully!')
  }

  const handlePasswordChange = (e) => {
    e.preventDefault()
    if (passwords.new !== passwords.confirm) {
      alert('Passwords do not match!')
      return
    }
    alert('Password changed successfully!')
    setPasswords({ current: '', new: '', confirm: '' })
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-white mb-2">Profile Settings</h1>
        <p className="text-white/60">Manage your account information and preferences</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-8 border-b border-white/10">
        {[
          { id: 'profile', label: 'Profile', icon: '👤' },
          { id: 'password', label: 'Password', icon: '🔒' },
          { id: 'certificates', label: 'Certificates', icon: '🏆' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
              activeTab === tab.id
                ? 'border-forex-gold text-forex-gold'
                : 'border-transparent text-white/50 hover:text-white'
            }`}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <div className="max-w-2xl">
          <form onSubmit={handleProfileUpdate} className="space-y-6">
            <div className="flex items-center gap-6 mb-8">
              <div className="w-24 h-24 bg-gradient-to-br from-forex-gold/30 to-forex-teal/30 rounded-2xl flex items-center justify-center text-5xl">
                👤
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white">{user.firstName} {user.lastName}</h2>
                <p className="text-white/50">{user.email}</p>
                <button type="button" className="mt-2 text-sm text-forex-gold hover:text-forex-teal transition-colors">
                  Change Avatar
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-white/70 mb-2">First Name</label>
                <input
                  type="text"
                  value={user.firstName}
                  onChange={(e) => setUser({ ...user, firstName: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-forex-gold/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white/70 mb-2">Last Name</label>
                <input
                  type="text"
                  value={user.lastName}
                  onChange={(e) => setUser({ ...user, lastName: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-forex-gold/50 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">Email Address</label>
              <input
                type="email"
                value={user.email}
                onChange={(e) => setUser({ ...user, email: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-forex-gold/50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">Phone Number</label>
              <input
                type="tel"
                value={user.phone}
                onChange={(e) => setUser({ ...user, phone: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-forex-gold/50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">Trading Experience</label>
              <select
                value={user.experience}
                onChange={(e) => setUser({ ...user, experience: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-forex-gold/50 transition-colors"
              >
                <option value="none" className="bg-forex-navy">Complete Beginner</option>
                <option value="beginner" className="bg-forex-navy">Some Knowledge (under 1 year)</option>
                <option value="intermediate" className="bg-forex-navy">Intermediate (1-3 years)</option>
                <option value="advanced" className="bg-forex-navy">Advanced (3+ years)</option>
              </select>
            </div>

            <button
              type="submit"
              className="px-8 py-3 bg-forex-gold text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-forex-gold/25 transition-all"
            >
              Save Changes
            </button>
          </form>
        </div>
      )}

      {/* Password Tab */}
      {activeTab === 'password' && (
        <div className="max-w-md">
          <form onSubmit={handlePasswordChange} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">Current Password</label>
              <input
                type="password"
                value={passwords.current}
                onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-forex-gold/50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">New Password</label>
              <input
                type="password"
                value={passwords.new}
                onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                required
                minLength={8}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-forex-gold/50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">Confirm New Password</label>
              <input
                type="password"
                value={passwords.confirm}
                onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-forex-gold/50 transition-colors"
              />
            </div>

            <button
              type="submit"
              className="px-8 py-3 bg-forex-gold text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-forex-gold/25 transition-all"
            >
              Change Password
            </button>
          </form>
        </div>
      )}

      {/* Certificates Tab */}
      {activeTab === 'certificates' && (
        <div>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Earned Certificate */}
            <div className="p-6 bg-gradient-to-br from-forex-gold/20 to-forex-teal/20 border border-forex-gold/30 rounded-2xl">
              <div className="flex items-start justify-between mb-4">
                <div className="text-4xl">🏆</div>
                <span className="px-2 py-1 bg-forex-gold/20 text-forex-gold text-xs rounded">Earned</span>
              </div>
              <h3 className="text-lg font-semibold text-white mb-1">Forex Fundamentals</h3>
              <p className="text-sm text-white/50 mb-4">Completed on Dec 15, 2024</p>
              <button className="w-full py-2 bg-forex-gold text-white font-medium rounded-lg hover:shadow-lg transition-all">
                Download Certificate
              </button>
            </div>

            {/* Locked Certificate */}
            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl opacity-60">
              <div className="flex items-start justify-between mb-4">
                <div className="text-4xl">🔒</div>
                <span className="px-2 py-1 bg-white/10 text-white/50 text-xs rounded">In Progress</span>
              </div>
              <h3 className="text-lg font-semibold text-white mb-1">Technical Analysis Mastery</h3>
              <p className="text-sm text-white/50 mb-4">Complete the course to earn</p>
              <button disabled className="w-full py-2 bg-white/10 text-white/50 font-medium rounded-lg cursor-not-allowed">
                25% Complete
              </button>
            </div>
          </div>

          {/* No Certificates State */}
          {false && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🏆</div>
              <h3 className="text-xl font-semibold text-white mb-2">No Certificates Yet</h3>
              <p className="text-white/50 mb-4">Complete a course to earn your first certificate</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

