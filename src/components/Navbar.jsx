import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="relative z-10 border-b border-white/10 backdrop-blur-md bg-forex-navy/80">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <img 
            src="/images/logo.png" 
            alt="DoxaFX Academy" 
            className="h-10 w-auto logo-transparent drop-shadow-[0_0_10px_rgba(185,76,247,0.5)] group-hover:drop-shadow-[0_0_20px_rgba(185,76,247,0.8)] transition-all duration-300" 
          />
          <div className="flex flex-col leading-none">
            <span className="text-xl font-display font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-forex-gold via-doxa-fuchsia to-forex-teal drop-shadow-[0_0_10px_rgba(185,76,247,0.5)]">
              DOXAFX
            </span>
            <span className="text-xs font-display font-medium tracking-widest -mt-1 text-transparent bg-clip-text bg-gradient-to-r from-doxa-pink to-forex-teal">
              ACADEMY
            </span>
          </div>
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          {[
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
            { name: 'Courses', path: '/courses' },
            { name: 'Contact', path: '/contact' },
          ].map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors duration-300 hover:text-forex-gold ${
                  isActive ? 'text-forex-gold' : 'text-white/70'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Link 
            to="/login" 
            className="hidden sm:block px-4 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors"
          >
            Sign In
          </Link>
          <Link 
            to="/register" 
            className="px-5 py-2.5 bg-gradient-to-r from-forex-gold via-doxa-fuchsia to-forex-teal text-white text-sm font-semibold rounded-lg hover:shadow-lg hover:shadow-forex-gold/40 transition-all duration-300 hover:scale-105"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  )
}
