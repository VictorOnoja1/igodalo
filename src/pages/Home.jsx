import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    // Set target date (e.g., next cohort start)
    const targetDate = new Date('2025-02-01T00:00:00')
    
    const timer = setInterval(() => {
      const now = new Date()
      const difference = targetDate - now

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const targetAudience = [
    {
      icon: "👨‍💼",
      title: "Complete Beginners",
      description: "You've heard about forex trading but don't know where to start. You're looking for a simple, step-by-step guide to understanding the markets."
    },
    {
      icon: "📈",
      title: "Aspiring Traders",
      description: "You want to learn proven trading strategies, risk management, and how to analyze markets like a professional trader."
    },
    {
      icon: "💼",
      title: "Side Income Seekers",
      description: "You're ready to explore forex as an additional income stream while keeping your day job, learning to trade part-time."
    },
    {
      icon: "🎯",
      title: "Experienced Traders",
      description: "You have some trading experience but want to refine your strategies, improve consistency, and take your trading to the next level."
    }
  ]

  const curriculum = {
    part1: [
      {
        module: "MODULE 1",
        title: "What Is Forex",
        lessons: [
          "What Is Forex",
          "What Is Forex Trading",
          "How Do We Participate In The Forex Market",
          "Can Everybody Participate In The Forex Market"
        ],
        activity: "Understanding the basics of the forex market"
      },
      {
        module: "MODULE 2",
        title: "Understanding Currencies",
        lessons: [
          "What Is A Currency",
          "What Are Currency Exchange Rates",
          "How Do We Trade Currencies",
          "Understanding Currency Pairs"
        ],
        activity: "Learn to identify and analyze currency pairs"
      },
      {
        module: "MODULE 3",
        title: "Pips, Pipettes & Lot Sizes",
        lessons: [
          "What Is A Pip, Pipette And Lot Size",
          "How Do We Calculate Pips And Lot Sizes"
        ],
        activity: "Practice calculating pips and lot sizes"
      },
      {
        module: "MODULE 4",
        title: "Forex Market Analysis",
        lessons: [
          "What Is The Forex Market",
          "What Are The Different Forex Market Analysis",
          "Fundamental Analysis Explained",
          "Sentimental Analysis Explained",
          "Technical Analysis Explained"
        ],
        activity: "Apply different analysis methods to the market"
      }
    ],
    part2: [
      {
        module: "MODULE 5",
        title: "Introduction To Trading Charts 📉",
        lessons: [
          "Introduction To A Trading Chart",
          "Understanding The TradingView Website",
          "Making Your Trading Chart Like Mine"
        ],
        activity: "Set up your TradingView chart"
      },
      {
        module: "MODULE 6",
        title: "Understanding Trading Candles",
        lessons: [
          "Introduction To A Trading Candle",
          "What Is A Buy Candle",
          "What Is A Sell Candle",
          "What Other Names Can We Call These Candles"
        ],
        activity: "Identify buy and sell candles on live charts"
      },
      {
        module: "MODULE 7",
        title: "Trading Platforms",
        lessons: [
          "Platforms For Trading",
          "How To Use The MetaTrader 4/5 Application",
          "What Is Market Execution",
          "What Is A Buy Limit And Sell Limit",
          "What Is A Buy Stop And Sell Stop",
          "How To Read And Understand A Buy And Sell Position Tool"
        ],
        activity: "Master the MetaTrader platform"
      }
    ],
    bonus: []
  }

  const benefits = [
    { icon: "🎥", title: "Video Lessons", description: "Learn at your own pace with engaging, step-by-step video tutorials that break down forex concepts easily." },
    { icon: "📋", title: "Trading Templates", description: "Save time with ready-to-use trading plan templates, journal templates, and analysis frameworks." },
    { icon: "📊", title: "Trading Tools", description: "Access to position size calculators, pip calculators, and other essential trading tools." },
    { icon: "✍️", title: "Practical Activities", description: "Apply what you've learned with hands-on exercises, demo trading, and real market analysis." },
    { icon: "👥", title: "Community & Support", description: "Join our Telegram community of traders, share ideas, and get support from mentors." },
    { icon: "🏆", title: "Certification", description: "Earn a certificate of completion that showcases your forex trading expertise." }
  ]

  const bonuses = [
    { title: "Forex Trading Cheat Sheet", description: "A comprehensive reference guide with all essential forex concepts, patterns, and strategies." },
    { title: "100+ Candlestick Patterns PDF", description: "Visual guide to recognizing and trading candlestick patterns effectively." },
    { title: "Trading Journal Template", description: "Excel/Notion template to track all your trades and analyze your performance." },
    { title: "Economic Calendar Setup Guide", description: "Learn to use economic calendars to anticipate market-moving events." },
    { title: "Risk Management Calculator", description: "Excel tool to calculate position sizes and manage risk on every trade." },
    { title: "Private Telegram Community", description: "Lifetime access to our exclusive community of forex traders." }
  ]

  const faqs = [
    { q: "How long does the program take to complete?", a: "The academy contains 7 comprehensive modules that you can complete at your own pace, with lifetime access to revisit the materials." },
    { q: "Do I need any prior trading experience?", a: "Not at all! The Forex Academy is designed for complete beginners. We start from the very basics and guide you step-by-step." },
    { q: "How much money do I need to start trading?", a: "You can start learning with a free demo account. When ready for live trading, you can start with as little as $50-100, though we recommend $200-500 for better risk management." },
    { q: "Will this program guarantee I make money?", a: "No course can guarantee profits in trading. What we guarantee is quality education and the skills needed to trade professionally. Success depends on your dedication, practice, and discipline." },
    { q: "What if I miss a live session?", a: "All live sessions are recorded and made available within 24 hours. You'll have lifetime access to all recordings." },
    { q: "What support will I receive?", a: "You'll get access to our Telegram community, weekly Q&A sessions, and direct support from our trading mentors." }
  ]

  const instructor = {
    name: "Chief Trader",
    title: "Lead Instructor",
    credentials: [
      "10+ Years Forex Trading Experience",
      "Certified Financial Markets Analyst",
      "Former Bank Trading Desk Analyst",
      "Managed $500K+ Trading Portfolio",
      "Trained 5,000+ Students Globally",
      "Published Trading Author"
    ]
  }

  return (
    <div className="overflow-hidden relative">
      {/* Floating Background Shapes */}
      <div className="floating-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
        <div className="shape shape-5"></div>
        <div className="shape shape-6"></div>
        <div className="shape shape-7"></div>
        <div className="shape shape-8"></div>
        <div className="shape shape-9"></div>
      </div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-20 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-forex-gold/10 border border-forex-gold/30 rounded-full mb-6 animate-fade-in-up animate-pulse-glow">
            <span className="text-forex-gold text-sm font-medium">🔥 NEXT COHORT STARTS FEBRUARY 1ST, 2025</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6 leading-tight">
            <span className="text-fade-in inline-block" style={{ animationDelay: '0.2s' }}>Learn Forex Trading for</span>
            <span className="block text-gradient-animate text-glow">
              Financial Freedom
            </span>
          </h1>
          
          <p className="text-xl text-white/60 mb-8 max-w-2xl mx-auto leading-relaxed text-fade-in" style={{ animationDelay: '0.4s' }}>
            Master forex trading from scratch — Learn proven strategies, risk management, 
            and market analysis to become a consistently profitable trader!
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Link 
              to="/register" 
              className="px-8 py-4 bg-gradient-to-r from-forex-gold to-doxa-pink text-white font-bold rounded-xl hover:shadow-2xl hover:shadow-forex-gold/30 transition-all duration-300 hover:scale-105 text-lg"
            >
              Get Enrolled →
            </Link>
            <Link 
              to="/courses" 
              className="px-8 py-4 border-2 border-white/20 text-white font-semibold rounded-xl hover:bg-white/5 hover:border-white/40 transition-all duration-300"
            >
              View Curriculum
            </Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            <div className="text-center">
              <div className="text-4xl font-display font-bold text-white">5,000+</div>
              <div className="text-white/50">Students Trained</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-display font-bold text-white">7 Modules</div>
              <div className="text-white/50">Comprehensive Training</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-display font-bold text-white">Lifetime</div>
              <div className="text-white/50">Access to Materials</div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Banner */}
      <section className="py-12 border-y border-white/10 bg-white/5 relative z-10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-2xl md:text-3xl font-display text-white/90 italic">
            "The forex market won't wait for you to learn.
            <span className="text-gradient-animate text-glow-animate"> Start now or get left behind.</span>"
          </p>
          <p className="mt-4 text-white/50">— Every Successful Trader</p>
        </div>
      </section>

      {/* Who is this for? */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-forex-gold font-medium mb-2 letter-spacing-animate">FOR WHO?</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              Who is <span className="text-gradient-animate">Forex Academy</span> For?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {targetAudience.map((item, index) => (
              <div
                key={index}
                className={`p-6 bg-white/5 border border-white/10 rounded-2xl card-hover icon-bounce animate-fade-in-up stagger-${index + 1}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-5xl mb-4 icon animate-float" style={{ animationDelay: `${index * 0.2}s` }}>{item.icon}</div>
                <h3 className="text-xl font-display font-bold text-white mb-3">{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/register" 
              className="inline-flex items-center gap-2 px-8 py-4 bg-forex-gold text-white font-bold rounded-xl hover:shadow-2xl hover:shadow-forex-gold/30 transition-all duration-300"
            >
              Join the Next Cohort →
            </Link>
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section className="py-24 border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-forex-gold font-medium mb-2 letter-spacing-animate">CURRICULUM</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              What You Will <span className="text-gradient-animate">Learn</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto text-fade-in">
              A complete 7-module curriculum designed to take you from complete beginner to confident trader
            </p>
          </div>

          {/* Part 1 */}
          <div className="mb-16">
            <div className="inline-block px-4 py-2 bg-forex-teal/20 text-forex-teal rounded-lg font-medium mb-8">
              PART 1: Foundation & Analysis (Week 1-4)
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {curriculum.part1.map((item, index) => (
                <div key={index} className="p-6 bg-white/5 border border-white/10 rounded-2xl card-hover animate-fade-in-up" style={{ animationDelay: `${index * 0.15}s` }}>
                  <div className="text-forex-gold font-medium text-sm mb-2">{item.module}</div>
                  <h3 className="text-xl font-display font-bold text-white mb-4">{item.title}</h3>
                  <ul className="space-y-2 mb-4">
                    {item.lessons.map((lesson, i) => (
                      <li key={i} className="flex items-start gap-2 text-white/60 text-sm">
                        <span className="text-forex-teal mt-1">✓</span>
                        <span>{lesson}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4 border-t border-white/10">
                    <p className="text-xs text-white/40">
                      <span className="text-forex-gold">ACTIVITY:</span> {item.activity}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Part 2 */}
          <div className="mb-16">
            <div className="inline-block px-4 py-2 bg-forex-gold/20 text-forex-gold rounded-lg font-medium mb-8">
              PART 2: Strategy & Psychology (Week 5-8)
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {curriculum.part2.map((item, index) => (
                <div key={index} className="p-6 bg-white/5 border border-white/10 rounded-2xl card-hover animate-fade-in-up" style={{ animationDelay: `${index * 0.15}s` }}>
                  <div className="text-forex-gold font-medium text-sm mb-2">{item.module}</div>
                  <h3 className="text-xl font-display font-bold text-white mb-4">{item.title}</h3>
                  <ul className="space-y-2 mb-4">
                    {item.lessons.map((lesson, i) => (
                      <li key={i} className="flex items-start gap-2 text-white/60 text-sm">
                        <span className="text-forex-teal mt-1">✓</span>
                        <span>{lesson}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4 border-t border-white/10">
                    <p className="text-xs text-white/40">
                      <span className="text-forex-gold">ACTIVITY:</span> {item.activity}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bonus */}
          <div>
            <div className="inline-block px-4 py-2 bg-purple-500/20 text-purple-400 rounded-lg font-medium mb-8">
              BONUS MODULE
            </div>
            
            <div className="grid md:grid-cols-1 max-w-2xl gap-6">
              {curriculum.bonus.map((item, index) => (
                <div key={index} className="p-6 bg-gradient-to-r from-purple-500/10 to-forex-teal/10 border border-white/10 rounded-2xl">
                  <div className="text-purple-400 font-medium text-sm mb-2">{item.module}</div>
                  <h3 className="text-xl font-display font-bold text-white mb-4">{item.title}</h3>
                  <ul className="space-y-2 mb-4">
                    {item.lessons.map((lesson, i) => (
                      <li key={i} className="flex items-start gap-2 text-white/60 text-sm">
                        <span className="text-purple-400 mt-1">✓</span>
                        <span>{lesson}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4 border-t border-white/10">
                    <p className="text-xs text-white/40">
                      <span className="text-purple-400">ACTIVITY:</span> {item.activity}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/register" 
              className="inline-flex items-center gap-2 px-8 py-4 bg-forex-gold text-white font-bold rounded-xl hover:shadow-2xl hover:shadow-forex-gold/30 transition-all duration-300"
            >
              Start Learning →
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-forex-gold font-medium mb-2 letter-spacing-animate">BENEFITS</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              What You Get <span className="text-gradient-animate">Access To</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="p-6 bg-white/5 border border-white/10 rounded-2xl card-hover icon-bounce animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl mb-4 icon animate-float" style={{ animationDelay: `${index * 0.3}s` }}>{benefit.icon}</div>
                <h3 className="text-lg font-display font-bold text-white mb-2">{benefit.title}</h3>
                <p className="text-white/50 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-forex-gold font-medium mb-2 letter-spacing-animate">ENROLLMENT</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              Join the <span className="text-gradient-animate text-glow">Academy</span>
            </h2>
          </div>

          <div className="max-w-lg mx-auto">
            <div className="p-8 bg-gradient-to-b from-white/10 to-white/5 border-2 border-forex-gold/50 rounded-3xl text-center relative overflow-hidden animate-fade-in-scale animate-pulse-glow">
              <div className="absolute top-0 right-0 bg-forex-gold text-white text-xs font-bold px-4 py-1 rounded-bl-lg">
                MOST POPULAR
              </div>
              
              <h3 className="text-2xl font-display font-bold text-white mb-2">Full Academy Access</h3>
              <p className="text-white/50 mb-6">Complete Forex Trading Education</p>
              
              <div className="mb-6">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-white/40 line-through text-2xl">₦150,000</span>
                  <span className="bg-red-500/20 text-red-400 text-xs px-2 py-1 rounded">50% OFF</span>
                </div>
                <div className="text-5xl font-display font-bold text-white">₦75,000</div>
                <p className="text-white/40 text-sm mt-1">One-time payment</p>
              </div>

              <ul className="text-left space-y-3 mb-8">
                {[
                  "8 Weeks of Video Lessons",
                  "Lifetime Access to Materials",
                  "Trading Templates & Tools",
                  "Private Telegram Community",
                  "Weekly Live Q&A Sessions",
                  "Certificate of Completion",
                  "All Bonus Materials"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-white/70">
                    <span className="text-forex-teal">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/register"
                className="block w-full py-4 bg-forex-gold text-white font-bold rounded-xl hover:shadow-2xl hover:shadow-forex-gold/30 transition-all duration-300 hover:scale-105 text-lg"
              >
                Enroll Now
              </Link>
              
              <p className="text-white/40 text-xs mt-4">Cards, Bank Transfer, USSD</p>
            </div>
          </div>
        </div>
      </section>

      {/* Instructor Section */}
      <section className="py-24 border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-white">Meet Your <span className="text-gradient-animate">Instructor</span></h2>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="p-8 bg-white/5 border border-white/10 rounded-3xl flex flex-col md:flex-row gap-8 items-center">
              <div className="w-40 h-40 bg-gradient-to-br from-forex-gold/30 to-forex-teal/30 rounded-2xl flex items-center justify-center text-7xl flex-shrink-0">
                👨‍💼
              </div>
              <div>
                <h3 className="text-2xl font-display font-bold text-white mb-1">{instructor.name}</h3>
                <p className="text-forex-gold mb-4">{instructor.title}</p>
                <ul className="space-y-2">
                  {instructor.credentials.map((cred, index) => (
                    <li key={index} className="flex items-center gap-2 text-white/60 text-sm">
                      <span className="text-forex-teal">•</span>
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bonuses Section */}
      <section className="py-24 border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-forex-gold font-medium mb-2 animate-float">🎁 BONUSES</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              You Also Get These <span className="text-gradient-animate">Bonuses</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bonuses.map((bonus, index) => (
              <div
                key={index}
                className="p-6 bg-gradient-to-br from-forex-gold/10 to-transparent border border-forex-gold/20 rounded-2xl card-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-3xl mb-3 animate-float" style={{ animationDelay: `${index * 0.2}s` }}>🎁</div>
                <h3 className="text-lg font-display font-bold text-white mb-2">{bonus.title}</h3>
                <p className="text-white/50 text-sm">{bonus.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 border-t border-white/5 relative z-10">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-forex-gold font-medium mb-2 letter-spacing-animate">FAQ</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              Frequently Asked <span className="text-gradient-animate">Questions</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="p-6 bg-white/5 border border-white/10 rounded-2xl card-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-lg font-semibold text-white mb-3">{faq.q}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Countdown & Final CTA */}
      <section className="py-20 border-t border-white/5 bg-gradient-to-r from-forex-gold/10 via-forex-teal/5 to-forex-teal/10 relative z-10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-display font-bold text-white mb-4 text-glow-animate">
            Registration Closes Soon!
          </h2>
          
          {/* Countdown Timer */}
          <div className="flex justify-center gap-4 mb-8">
            {[
              { value: timeLeft.days, label: 'Days' },
              { value: timeLeft.hours, label: 'Hours' },
              { value: timeLeft.minutes, label: 'Minutes' },
              { value: timeLeft.seconds, label: 'Seconds' }
            ].map((item, index) => (
              <div 
                key={index} 
                className="bg-forex-navy/50 border border-white/10 rounded-xl p-4 min-w-[80px] card-hover animate-fade-in-scale"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-3xl font-display font-bold text-forex-gold">{String(item.value).padStart(2, '0')}</div>
                <div className="text-xs text-white/50">{item.label}</div>
              </div>
            ))}
          </div>

          <p className="text-white/60 mb-8 max-w-xl mx-auto">
            Join thousands of traders who have transformed their financial future through our academy.
          </p>

          <Link 
            to="/register" 
            className="inline-flex items-center gap-2 px-10 py-5 bg-forex-gold text-white font-bold rounded-xl hover:shadow-2xl hover:shadow-forex-gold/30 transition-all duration-300 hover:scale-105 text-xl"
          >
            Enroll Now — ₦75,000 →
          </Link>
        </div>
      </section>
    </div>
  )
}
