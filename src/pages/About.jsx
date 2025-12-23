import { Link } from 'react-router-dom'

export default function About() {
  const team = [
    {
      name: "Michael Chen",
      role: "Founder & Lead Instructor",
      experience: "15+ years in Forex",
      image: "👨‍💼"
    },
    {
      name: "Sarah Williams",
      role: "Technical Analysis Expert",
      experience: "12+ years in Trading",
      image: "👩‍💼"
    },
    {
      name: "David Thompson",
      role: "Risk Management Specialist",
      experience: "10+ years in Finance",
      image: "👨‍💻"
    },
    {
      name: "Emily Rodriguez",
      role: "Student Success Manager",
      experience: "8+ years in Education",
      image: "👩‍🏫"
    }
  ]

  const milestones = [
    { year: "2018", title: "Founded", description: "Forex Academy was established with a vision to democratize trading education" },
    { year: "2019", title: "1,000 Students", description: "Reached our first thousand enrolled students worldwide" },
    { year: "2021", title: "Global Expansion", description: "Expanded to serve students in over 50 countries" },
    { year: "2023", title: "15,000+ Students", description: "Growing community of successful traders" },
  ]

  const values = [
    { icon: "🎯", title: "Excellence", description: "We strive for the highest quality in everything we do" },
    { icon: "🤝", title: "Integrity", description: "Honest and transparent in all our dealings" },
    { icon: "💡", title: "Innovation", description: "Continuously improving our teaching methods" },
    { icon: "🌍", title: "Accessibility", description: "Making quality education available to everyone" },
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-16">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-6">
            <span className="text-sm text-white/70">Our Story</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
            About
            <span className="block bg-gradient-to-r from-forex-gold via-amber-400 to-forex-teal bg-clip-text text-transparent">
              Forex Academy
            </span>
          </h1>
          
          <p className="text-xl text-white/60 leading-relaxed">
            We're on a mission to empower individuals with the knowledge and skills 
            they need to succeed in the forex market. Founded by traders, for traders.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-display font-bold text-white mb-6">
                Our Mission
              </h2>
              <p className="text-white/60 text-lg leading-relaxed mb-6">
                At Forex Academy, we believe that financial education should be accessible 
                to everyone. Our mission is to provide world-class trading education that 
                transforms beginners into confident traders.
              </p>
              <p className="text-white/60 leading-relaxed mb-8">
                We've helped over 15,000 students from 50+ countries achieve their trading 
                goals through our comprehensive courses, live mentorship, and supportive 
                community. Our curriculum is constantly updated to reflect the latest market 
                trends and trading strategies.
              </p>
              <Link 
                to="/courses" 
                className="inline-flex items-center gap-2 px-6 py-3 bg-forex-gold text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-forex-gold/25 transition-all duration-300"
              >
                Explore Our Courses
                <span>→</span>
              </Link>
            </div>
            
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-forex-gold/20 to-forex-teal/20 border border-white/10 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-8xl mb-4">🎓</div>
                  <div className="text-3xl font-display font-bold text-white mb-2">15,000+</div>
                  <div className="text-white/60">Successful Graduates</div>
                </div>
              </div>
              
              {/* Floating stats */}
              <div className="absolute -top-4 -right-4 px-4 py-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl">
                <div className="text-2xl font-bold text-forex-gold">98%</div>
                <div className="text-xs text-white/50">Success Rate</div>
              </div>
              <div className="absolute -bottom-4 -left-4 px-4 py-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl">
                <div className="text-2xl font-bold text-forex-teal">50+</div>
                <div className="text-xs text-white/50">Countries</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-white mb-4">
              Our Core Values
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              The principles that guide everything we do at Forex Academy
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="group p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 hover:border-forex-gold/30 transition-all duration-500 text-center"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-lg font-display font-semibold text-white mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-white/50">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-white mb-4">
              Our Journey
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              From a small startup to a global trading education platform
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-gradient-to-b from-forex-gold via-forex-teal to-forex-gold/20"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex flex-col md:flex-row gap-8 items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-forex-gold/30 transition-colors">
                      <div className="text-forex-gold font-display font-bold text-2xl mb-2">
                        {milestone.year}
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-2">
                        {milestone.title}
                      </h3>
                      <p className="text-white/60 text-sm">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="hidden md:flex w-4 h-4 bg-forex-gold rounded-full border-4 border-forex-navy z-10"></div>
                  
                  <div className="flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-white mb-4">
              Meet Our Team
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Learn from experienced professionals who are passionate about your success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="group p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 hover:border-forex-gold/30 transition-all duration-500 text-center"
              >
                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-forex-gold/20 to-forex-teal/20 rounded-full flex items-center justify-center text-5xl group-hover:scale-110 transition-transform duration-300">
                  {member.image}
                </div>
                <h3 className="text-lg font-display font-semibold text-white mb-1">
                  {member.name}
                </h3>
                <p className="text-forex-gold text-sm mb-2">
                  {member.role}
                </p>
                <p className="text-white/50 text-sm">
                  {member.experience}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-forex-gold/20 via-forex-teal/10 to-forex-gold/20 border border-white/10 p-12 text-center">
            <div className="relative z-10">
              <h2 className="text-4xl font-display font-bold text-white mb-4">
                Join Our Community
              </h2>
              <p className="text-white/60 max-w-xl mx-auto mb-8">
                Start your trading journey with Forex Academy today and become part 
                of our growing community of successful traders.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link 
                  to="/register" 
                  className="px-8 py-4 bg-forex-gold text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-forex-gold/30 transition-all duration-300 hover:scale-105"
                >
                  Get Started Free
                </Link>
                <Link 
                  to="/contact" 
                  className="px-8 py-4 border border-white/20 text-white font-medium rounded-xl hover:bg-white/5 transition-all duration-300"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

