import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Courses() {
  const [selectedLevel, setSelectedLevel] = useState('All')
  
  const courses = [
    {
      id: 1,
      title: "Forex Fundamentals",
      description: "Master the basics of forex trading, understand currency pairs, and learn how the market works.",
      level: "Beginner",
      duration: "4 weeks",
      lessons: 24,
      students: 3240,
      rating: 4.9,
      image: "📊",
      price: 99,
      topics: ["Currency Pairs", "Market Hours", "Basic Analysis", "Risk Management"]
    },
    {
      id: 2,
      title: "Technical Analysis Mastery",
      description: "Learn to read charts, identify patterns, and use technical indicators for better trading decisions.",
      level: "Intermediate",
      duration: "6 weeks",
      lessons: 36,
      students: 2180,
      rating: 4.8,
      image: "📈",
      price: 199,
      topics: ["Chart Patterns", "Candlesticks", "Indicators", "Trend Analysis"]
    },
    {
      id: 3,
      title: "Advanced Trading Strategies",
      description: "Develop sophisticated trading strategies used by professional traders worldwide.",
      level: "Advanced",
      duration: "8 weeks",
      lessons: 48,
      students: 1560,
      rating: 4.9,
      image: "🎯",
      price: 299,
      topics: ["Scalping", "Swing Trading", "Position Trading", "Algorithmic Trading"]
    },
    {
      id: 4,
      title: "Risk Management Essentials",
      description: "Learn how to protect your capital and manage risk effectively in volatile markets.",
      level: "Beginner",
      duration: "3 weeks",
      lessons: 18,
      students: 2890,
      rating: 4.7,
      image: "🛡️",
      price: 79,
      topics: ["Position Sizing", "Stop Loss", "Risk/Reward", "Portfolio Management"]
    },
    {
      id: 5,
      title: "Price Action Trading",
      description: "Trade using pure price action without relying on lagging indicators.",
      level: "Intermediate",
      duration: "5 weeks",
      lessons: 30,
      students: 1920,
      rating: 4.8,
      image: "📉",
      price: 179,
      topics: ["Support/Resistance", "Breakouts", "Reversals", "Market Structure"]
    },
    {
      id: 6,
      title: "Forex Psychology & Mindset",
      description: "Master the mental game of trading and develop a winning trader's mindset.",
      level: "Advanced",
      duration: "4 weeks",
      lessons: 20,
      students: 1340,
      rating: 4.9,
      image: "🧠",
      price: 149,
      topics: ["Emotional Control", "Discipline", "Trading Plan", "Performance Review"]
    }
  ]

  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced']
  
  const filteredCourses = selectedLevel === 'All' 
    ? courses 
    : courses.filter(course => course.level === selectedLevel)

  return (
    <>
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-12">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
            Our
            <span className="bg-gradient-to-r from-forex-gold via-amber-400 to-forex-teal bg-clip-text text-transparent"> Courses</span>
          </h1>
          <p className="text-xl text-white/60 leading-relaxed mb-8">
            Comprehensive trading courses designed to take you from beginner to professional trader. 
            Learn at your own pace with lifetime access.
          </p>
          
          {/* Stats */}
          <div className="flex justify-center gap-12 mb-12">
            <div>
              <div className="text-3xl font-display font-bold text-white">6</div>
              <div className="text-sm text-white/50">Courses</div>
            </div>
            <div className="w-px bg-white/10"></div>
            <div>
              <div className="text-3xl font-display font-bold text-white">176</div>
              <div className="text-sm text-white/50">Lessons</div>
            </div>
            <div className="w-px bg-white/10"></div>
            <div>
              <div className="text-3xl font-display font-bold text-white">13K+</div>
              <div className="text-sm text-white/50">Students</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="max-w-7xl mx-auto px-6 pb-8">
        <div className="flex flex-wrap justify-center gap-3">
          {levels.map((level) => (
            <button
              key={level}
              onClick={() => setSelectedLevel(level)}
              className={`px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${
                selectedLevel === level
                  ? 'bg-forex-gold text-white'
                  : 'bg-white/5 text-white/70 border border-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </section>

      {/* Courses Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <Link
              key={course.id}
              to={`/courses/${course.id}`}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 hover:border-forex-gold/40 transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-forex-gold/0 to-forex-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="text-5xl group-hover:scale-110 transition-transform duration-300">
                    {course.image}
                  </div>
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                    course.level === 'Beginner' ? 'bg-forex-teal/20 text-forex-teal' :
                    course.level === 'Intermediate' ? 'bg-forex-gold/20 text-forex-gold' :
                    'bg-purple-500/20 text-purple-400'
                  }`}>
                    {course.level}
                  </span>
                </div>
                
                <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-forex-gold transition-colors">
                  {course.title}
                </h3>
                
                <p className="text-sm text-white/50 mb-4 line-clamp-2">
                  {course.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {course.topics.slice(0, 3).map((topic, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 bg-white/5 rounded text-xs text-white/50"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 text-sm text-white/50 mb-6">
                  <span className="flex items-center gap-1">
                    ⏱ {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    📖 {course.lessons} lessons
                  </span>
                  <span className="flex items-center gap-1">
                    ⭐ {course.rating}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div>
                    <span className="text-2xl font-bold text-forex-gold">${course.price}</span>
                    <span className="text-sm text-white/40 ml-2">one-time</span>
                  </div>
                  <span className="text-sm text-white/50">
                    {course.students.toLocaleString()} students
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-display font-bold text-white mb-4">
            Not sure where to start?
          </h2>
          <p className="text-white/60 mb-8 max-w-xl mx-auto">
            Take our quick assessment to find the perfect course for your skill level and goals.
          </p>
          <Link 
            to="/contact" 
            className="inline-flex items-center gap-2 px-8 py-4 bg-forex-gold text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-forex-gold/30 transition-all duration-300 hover:scale-105"
          >
            Get Personalized Recommendation
            <span>→</span>
          </Link>
        </div>
      </section>
    </>
  )
}

