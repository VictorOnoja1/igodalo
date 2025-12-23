import { NavLink, Outlet, Link } from 'react-router-dom'

export default function AdminLayout() {
  const menuItems = [
    { path: '/admin', icon: '📊', label: 'Dashboard', end: true },
    { path: '/admin/courses', icon: '📚', label: 'Courses' },
    { path: '/admin/users', icon: '👥', label: 'Users' },
    { path: '/admin/enrollments', icon: '📝', label: 'Enrollments' },
    { path: '/admin/payments', icon: '💰', label: 'Payments' },
    { path: '/admin/settings', icon: '⚙️', label: 'Settings' }
  ]

  return (
    <div className="min-h-screen bg-forex-navy flex">
      {/* Sidebar */}
      <aside className="w-64 bg-doxa-purple/10 border-r border-doxa-purple/20 min-h-screen fixed left-0 top-0 z-30 hidden lg:block">
        {/* Logo */}
        <div className="p-6 border-b border-doxa-purple/20">
          <Link to="/admin" className="flex items-center gap-2">
            <img src="/images/logo.png" alt="DoxaFX Academy" className="h-10 w-auto logo-transparent" />
            <div className="flex flex-col leading-none">
              <span className="text-lg font-display font-bold text-white tracking-wide">DOXAFX</span>
              <span className="text-[10px] font-display text-white/70 -mt-0.5">Admin Panel</span>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="p-4">
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      isActive
                        ? 'bg-doxa-purple text-white font-semibold'
                        : 'text-white/70 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  <span className="text-xl">{item.icon}</span>
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Quick Actions */}
        <div className="absolute bottom-20 left-0 right-0 px-4">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 bg-white/5 rounded-xl text-white/50 hover:text-white hover:bg-white/10 transition-all"
          >
            <span>🌐</span>
            <span className="text-sm">View Site</span>
          </Link>
        </div>

        {/* Logout */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-doxa-purple/20">
          <button className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-red-400 hover:bg-red-500/10 transition-all">
            <span className="text-xl">🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 lg:ml-64">
        {/* Top Bar */}
        <header className="bg-forex-navy/80 backdrop-blur-md border-b border-white/10 px-6 py-4 sticky top-0 z-20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button className="lg:hidden text-white p-2">
                <span className="text-2xl">☰</span>
              </button>
              <div className="px-3 py-1 bg-doxa-purple/20 text-white text-xs font-medium rounded">
                ADMIN MODE
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="relative p-2 text-white/70 hover:text-white transition-colors">
                <span className="text-xl">🔔</span>
                <span className="absolute top-1 right-1 w-2 h-2 bg-doxa-purple rounded-full"></span>
              </button>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-doxa-purple/30 to-doxa-pink/30 rounded-full flex items-center justify-center">
                  <span className="text-lg">👨‍💼</span>
                </div>
                <div className="hidden md:block">
                  <div className="text-sm font-medium text-white">Admin User</div>
                  <div className="text-xs text-white">Super Admin</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

