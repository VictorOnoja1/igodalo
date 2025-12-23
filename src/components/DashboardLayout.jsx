import { NavLink, Outlet, Link } from 'react-router-dom'

export default function DashboardLayout() {
  const menuItems = [
    { path: '/dashboard', icon: '🏠', label: 'Dashboard', end: true },
    { path: '/dashboard/courses', icon: '📚', label: 'My Courses' },
    { path: '/dashboard/profile', icon: '👤', label: 'Profile' },
  ]

  return (
    <div className="min-h-screen bg-forex-navy flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white/5 border-r border-white/10 min-h-screen fixed left-0 top-0 z-30 hidden lg:block">
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <Link to="/" className="flex items-center gap-2">
            <img src="/images/logo.png" alt="DoxaFX Academy" className="h-10 w-auto logo-transparent" />
            <div className="flex flex-col leading-none">
              <span className="text-lg font-display font-bold text-white tracking-wide">DOXAFX</span>
              <span className="text-[10px] font-display font-medium text-white/70 tracking-widest -mt-0.5">ACADEMY</span>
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
                        ? 'bg-forex-gold text-white font-semibold'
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

          {/* Divider */}
          <div className="my-6 border-t border-white/10"></div>

          {/* Quick Links */}
          <ul className="space-y-2">
            <li>
              <a
                href="#"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/70 hover:bg-white/5 hover:text-white transition-all"
              >
                <span className="text-xl">💬</span>
                <span>Community</span>
              </a>
            </li>
            <li>
              <Link
                to="/contact"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/70 hover:bg-white/5 hover:text-white transition-all"
              >
                <span className="text-xl">🆘</span>
                <span>Get Support</span>
              </Link>
            </li>
          </ul>
        </nav>

        {/* Bottom Section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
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
            {/* Mobile Menu Button */}
            <button className="lg:hidden text-white p-2">
              <span className="text-2xl">☰</span>
            </button>

            {/* Search */}
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl">
              <span className="text-white/30">🔍</span>
              <input
                type="text"
                placeholder="Search courses..."
                className="bg-transparent border-none outline-none text-white placeholder-white/30 w-48"
              />
            </div>

            {/* User Menu */}
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-white/70 hover:text-white transition-colors">
                <span className="text-xl">🔔</span>
                <span className="absolute top-1 right-1 w-2 h-2 bg-forex-gold rounded-full"></span>
              </button>
              
              <Link to="/dashboard/profile" className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-forex-gold/30 to-forex-teal/30 rounded-full flex items-center justify-center">
                  <span className="text-lg">👤</span>
                </div>
                <div className="hidden md:block">
                  <div className="text-sm font-medium text-white">John Doe</div>
                  <div className="text-xs text-white/50">Student</div>
                </div>
              </Link>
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

