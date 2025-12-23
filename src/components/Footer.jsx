import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <img src="/images/logo.png" alt="DoxaFX Academy" className="h-10 w-auto logo-transparent drop-shadow-[0_0_10px_rgba(185,76,247,0.5)]" />
              <div className="flex flex-col leading-none">
                <span className="text-xl font-display font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-forex-gold via-doxa-fuchsia to-forex-teal">DOXAFX</span>
                <span className="text-xs font-display font-medium tracking-widest -mt-1 text-transparent bg-clip-text bg-gradient-to-r from-doxa-pink to-forex-teal">ACADEMY</span>
              </div>
            </Link>
            <p className="text-white/50 text-sm max-w-md leading-relaxed">
              Empowering traders worldwide with expert-led courses, proven strategies, 
              and a supportive community. Start your journey to financial freedom today.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Courses', path: '/courses' },
                { name: 'Contact', path: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className="text-sm text-white/50 hover:text-forex-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Account</h4>
            <ul className="space-y-2">
              {[
                { name: 'Sign In', path: '/login' },
                { name: 'Register', path: '/register' },
                { name: 'My Courses', path: '/courses' },
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className="text-sm text-white/50 hover:text-forex-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-6 text-sm text-white/50">
            <a href="#" className="hover:text-forex-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-forex-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-forex-gold transition-colors">Support</a>
          </div>
          
          <div className="text-sm text-white/30">
            © 2024 DoxaFX Academy. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}
