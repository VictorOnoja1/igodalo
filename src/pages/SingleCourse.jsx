import { useParams, Link } from 'react-router-dom'

export default function SingleCourse() {
  const { id } = useParams()
  
  const courses = {
    1: {
      id: 1,
      title: "Forex Fundamentals",
      description: "Master the basics of forex trading, understand currency pairs, and learn how the market works. This comprehensive course is perfect for beginners who want to build a solid foundation in forex trading.",
      level: "Beginner",
      duration: "4 weeks",
      lessons: 24,
      students: 3240,
      rating: 4.9,
      reviews: 892,
      image: "📊",
      price: 99,
      instructor: {
        name: "Michael Chen",
        role: "Founder & Lead Instructor",
        experience: "15+ years",
        image: "👨‍💼"
      },
      topics: ["Currency Pairs", "Market Hours", "Basic Analysis", "Risk Management"],
      curriculum: [
        { module: "Introduction to Forex", lessons: 4, duration: "2 hours" },
        { module: "Understanding Currency Pairs", lessons: 5, duration: "3 hours" },
        { module: "Market Structure & Sessions", lessons: 4, duration: "2.5 hours" },
        { module: "Basic Technical Analysis", lessons: 6, duration: "4 hours" },
        { module: "Fundamental Analysis Basics", lessons: 3, duration: "2 hours" },
        { module: "Risk Management Fundamentals", lessons: 2, duration: "1.5 hours" }
      ],
      features: [
        "24 video lessons",
        "Lifetime access",
        "Certificate of completion",
        "Practice exercises",
        "Community access",
        "Live Q&A sessions"
      ]
    },
    2: {
      id: 2,
      title: "Technical Analysis Mastery",
      description: "Learn to read charts, identify patterns, and use technical indicators for better trading decisions. This intermediate course will transform how you analyze the markets.",
      level: "Intermediate",
      duration: "6 weeks",
      lessons: 36,
      students: 2180,
      rating: 4.8,
      reviews: 654,
      image: "📈",
      price: 199,
      instructor: {
        name: "Sarah Williams",
        role: "Technical Analysis Expert",
        experience: "12+ years",
        image: "👩‍💼"
      },
      topics: ["Chart Patterns", "Candlesticks", "Indicators", "Trend Analysis"],
      curriculum: [
        { module: "Chart Types & Timeframes", lessons: 5, duration: "3 hours" },
        { module: "Candlestick Patterns", lessons: 8, duration: "5 hours" },
        { module: "Chart Patterns", lessons: 7, duration: "4.5 hours" },
        { module: "Technical Indicators", lessons: 8, duration: "5 hours" },
        { module: "Trend Analysis & Trading", lessons: 5, duration: "3.5 hours" },
        { module: "Building Your Strategy", lessons: 3, duration: "2 hours" }
      ],
      features: [
        "36 video lessons",
        "Lifetime access",
        "Certificate of completion",
        "Real chart examples",
        "Trading templates",
        "1-on-1 mentoring session"
      ]
    },
    3: {
      id: 3,
      title: "Advanced Trading Strategies",
      description: "Develop sophisticated trading strategies used by professional traders worldwide. Master advanced concepts and take your trading to the next level.",
      level: "Advanced",
      duration: "8 weeks",
      lessons: 48,
      students: 1560,
      rating: 4.9,
      reviews: 423,
      image: "🎯",
      price: 299,
      instructor: {
        name: "David Thompson",
        role: "Risk Management Specialist",
        experience: "10+ years",
        image: "👨‍💻"
      },
      topics: ["Scalping", "Swing Trading", "Position Trading", "Algorithmic Trading"],
      curriculum: [
        { module: "Advanced Market Structure", lessons: 6, duration: "4 hours" },
        { module: "Scalping Strategies", lessons: 8, duration: "5.5 hours" },
        { module: "Swing Trading Systems", lessons: 10, duration: "7 hours" },
        { module: "Position Trading", lessons: 8, duration: "5 hours" },
        { module: "Multi-Timeframe Analysis", lessons: 6, duration: "4 hours" },
        { module: "Building Trading Systems", lessons: 10, duration: "7 hours" }
      ],
      features: [
        "48 video lessons",
        "Lifetime access",
        "Certificate of completion",
        "Strategy templates",
        "Private Discord access",
        "Monthly live sessions"
      ]
    },
    4: {
      id: 4,
      title: "Risk Management Essentials",
      description: "Learn how to protect your capital and manage risk effectively in volatile markets. Essential knowledge for every serious trader.",
      level: "Beginner",
      duration: "3 weeks",
      lessons: 18,
      students: 2890,
      rating: 4.7,
      reviews: 567,
      image: "🛡️",
      price: 79,
      instructor: {
        name: "Michael Chen",
        role: "Founder & Lead Instructor",
        experience: "15+ years",
        image: "👨‍💼"
      },
      topics: ["Position Sizing", "Stop Loss", "Risk/Reward", "Portfolio Management"],
      curriculum: [
        { module: "Understanding Risk", lessons: 4, duration: "2 hours" },
        { module: "Position Sizing Methods", lessons: 5, duration: "3 hours" },
        { module: "Stop Loss Strategies", lessons: 4, duration: "2.5 hours" },
        { module: "Risk/Reward Optimization", lessons: 3, duration: "2 hours" },
        { module: "Portfolio Risk Management", lessons: 2, duration: "1.5 hours" }
      ],
      features: [
        "18 video lessons",
        "Lifetime access",
        "Risk calculator tool",
        "Position size templates",
        "Community access"
      ]
    },
    5: {
      id: 5,
      title: "Price Action Trading",
      description: "Trade using pure price action without relying on lagging indicators. Learn to read the market like a professional.",
      level: "Intermediate",
      duration: "5 weeks",
      lessons: 30,
      students: 1920,
      rating: 4.8,
      reviews: 489,
      image: "📉",
      price: 179,
      instructor: {
        name: "Sarah Williams",
        role: "Technical Analysis Expert",
        experience: "12+ years",
        image: "👩‍💼"
      },
      topics: ["Support/Resistance", "Breakouts", "Reversals", "Market Structure"],
      curriculum: [
        { module: "Price Action Basics", lessons: 5, duration: "3 hours" },
        { module: "Support & Resistance", lessons: 6, duration: "4 hours" },
        { module: "Breakout Trading", lessons: 6, duration: "4 hours" },
        { module: "Reversal Patterns", lessons: 7, duration: "5 hours" },
        { module: "Advanced Price Action", lessons: 6, duration: "4 hours" }
      ],
      features: [
        "30 video lessons",
        "Lifetime access",
        "Certificate of completion",
        "Live chart analysis",
        "Trading journal template"
      ]
    },
    6: {
      id: 6,
      title: "Forex Psychology & Mindset",
      description: "Master the mental game of trading and develop a winning trader's mindset. The most overlooked but crucial aspect of trading success.",
      level: "Advanced",
      duration: "4 weeks",
      lessons: 20,
      students: 1340,
      rating: 4.9,
      reviews: 312,
      image: "🧠",
      price: 149,
      instructor: {
        name: "Emily Rodriguez",
        role: "Trading Psychology Coach",
        experience: "8+ years",
        image: "👩‍🏫"
      },
      topics: ["Emotional Control", "Discipline", "Trading Plan", "Performance Review"],
      curriculum: [
        { module: "Trading Psychology Basics", lessons: 4, duration: "2.5 hours" },
        { module: "Emotional Intelligence", lessons: 5, duration: "3 hours" },
        { module: "Building Discipline", lessons: 4, duration: "2.5 hours" },
        { module: "Creating Your Trading Plan", lessons: 4, duration: "3 hours" },
        { module: "Performance Optimization", lessons: 3, duration: "2 hours" }
      ],
      features: [
        "20 video lessons",
        "Lifetime access",
        "Trading journal",
        "Mindset exercises",
        "Weekly group coaching"
      ]
    }
  }

  const course = courses[id] || courses[1]

  return (
    <>
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-12 pb-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Course Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-white/50">
              <Link to="/courses" className="hover:text-forex-gold transition-colors">Courses</Link>
              <span>/</span>
              <span className="text-white/70">{course.title}</span>
            </div>

            <div className="flex items-center gap-4">
              <span className={`px-4 py-1.5 text-sm font-medium rounded-full ${
                course.level === 'Beginner' ? 'bg-forex-teal/20 text-forex-teal' :
                course.level === 'Intermediate' ? 'bg-forex-gold/20 text-forex-gold' :
                'bg-purple-500/20 text-purple-400'
              }`}>
                {course.level}
              </span>
              <div className="flex items-center gap-1 text-sm">
                <span className="text-forex-gold">⭐ {course.rating}</span>
                <span className="text-white/50">({course.reviews} reviews)</span>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-display font-bold text-white">
              {course.title}
            </h1>

            <p className="text-lg text-white/60 leading-relaxed">
              {course.description}
            </p>

            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center gap-2 text-white/70">
                <span className="text-xl">⏱</span>
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center gap-2 text-white/70">
                <span className="text-xl">📖</span>
                <span>{course.lessons} lessons</span>
              </div>
              <div className="flex items-center gap-2 text-white/70">
                <span className="text-xl">👥</span>
                <span>{course.students.toLocaleString()} students</span>
              </div>
            </div>

            {/* Topics */}
            <div className="flex flex-wrap gap-2">
              {course.topics.map((topic, index) => (
                <span 
                  key={index}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white/70"
                >
                  {topic}
                </span>
              ))}
            </div>

            {/* Instructor */}
            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-lg font-semibold text-white mb-4">Your Instructor</h3>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-forex-gold/20 to-forex-teal/20 rounded-full flex items-center justify-center text-3xl">
                  {course.instructor.image}
                </div>
                <div>
                  <div className="font-semibold text-white">{course.instructor.name}</div>
                  <div className="text-sm text-forex-gold">{course.instructor.role}</div>
                  <div className="text-sm text-white/50">{course.instructor.experience} experience</div>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 p-8 bg-gradient-to-b from-white/10 to-white/5 border border-white/10 rounded-3xl">
              <div className="text-center mb-8">
                <div className="text-7xl mb-4">{course.image}</div>
                <div className="text-4xl font-bold text-white mb-2">${course.price}</div>
                <div className="text-sm text-white/50">One-time payment • Lifetime access</div>
              </div>

              <Link
                to="/register"
                className="block w-full py-4 bg-gradient-to-r from-forex-gold to-amber-500 text-white font-semibold rounded-xl text-center hover:shadow-2xl hover:shadow-forex-gold/30 transition-all duration-300 hover:scale-105 mb-4"
              >
                Enroll Now
              </Link>

              <Link
                to="/contact"
                className="block w-full py-4 border border-white/20 text-white font-medium rounded-xl text-center hover:bg-white/5 transition-all duration-300 mb-8"
              >
                Ask a Question
              </Link>

              <div className="space-y-3">
                <h4 className="font-semibold text-white mb-4">This course includes:</h4>
                {course.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 text-sm text-white/70">
                    <span className="text-forex-teal">✓</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="lg:max-w-2xl">
          <h2 className="text-3xl font-display font-bold text-white mb-8">
            Course Curriculum
          </h2>

          <div className="space-y-4">
            {course.curriculum.map((module, index) => (
              <div
                key={index}
                className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-forex-gold/30 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-forex-gold/20 rounded-lg flex items-center justify-center text-forex-gold font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">{module.module}</h3>
                      <div className="text-sm text-white/50">
                        {module.lessons} lessons • {module.duration}
                      </div>
                    </div>
                  </div>
                  <span className="text-white/30">▼</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-display font-bold text-white mb-4">
            Ready to Start Learning?
          </h2>
          <p className="text-white/60 mb-8 max-w-xl mx-auto">
            Join {course.students.toLocaleString()} students who are already mastering forex trading with this course.
          </p>
          <Link 
            to="/register" 
            className="inline-flex items-center gap-2 px-8 py-4 bg-forex-gold text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-forex-gold/30 transition-all duration-300 hover:scale-105"
          >
            Enroll Now for ${course.price}
            <span>→</span>
          </Link>
        </div>
      </section>
    </>
  )
}

