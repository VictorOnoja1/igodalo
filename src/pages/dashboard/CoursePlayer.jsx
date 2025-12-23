import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'

export default function CoursePlayer() {
  const { courseId } = useParams()
  const [activeLesson, setActiveLesson] = useState(0)

  const course = {
    title: 'Forex Trading for Beginners',
    modules: [
      {
        title: 'Module 1: What Is Forex',
        lessons: [
          { id: 1, title: 'What Is Forex', duration: '10:30', completed: true },
          { id: 2, title: 'What Is Forex Trading', duration: '15:45', completed: true },
          { id: 3, title: 'How Do We Participate In The Forex Market', duration: '12:20', completed: false },
          { id: 4, title: 'Can Everybody Participate In The Forex Market', duration: '8:15', completed: false }
        ]
      },
      {
        title: 'Module 2: Understanding Currencies',
        lessons: [
          { id: 5, title: 'What Is A Currency', duration: '11:00', completed: false },
          { id: 6, title: 'What Are Currency Exchange Rates', duration: '14:30', completed: false },
          { id: 7, title: 'How Do We Trade Currencies', duration: '16:45', completed: false },
          { id: 8, title: 'Understanding Currency Pairs', duration: '13:20', completed: false }
        ]
      },
      {
        title: 'Module 3: Pips & Lot Sizes',
        lessons: [
          { id: 9, title: 'What Is A Pip, Pipette And Lot Size', duration: '18:00', completed: false },
          { id: 10, title: 'How Do We Calculate Pips And Lot Sizes', duration: '20:15', completed: false }
        ]
      }
    ]
  }

  const allLessons = course.modules.flatMap(m => m.lessons)
  const currentLesson = allLessons[activeLesson]

  return (
    <div className="min-h-screen bg-forex-navy flex">
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="bg-forex-navy/80 backdrop-blur-md border-b border-white/10 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/dashboard/courses" className="text-white/50 hover:text-white transition-colors">
              ← Back to Courses
            </Link>
            <div className="h-6 w-px bg-white/20" />
            <h1 className="text-white font-medium">{course.title}</h1>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-32 h-2 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-forex-gold rounded-full" style={{ width: '25%' }} />
            </div>
            <span className="text-white/50 text-sm">25%</span>
          </div>
        </header>

        {/* Video Player */}
        <div className="flex-1 flex items-center justify-center bg-black">
          <div className="w-full max-w-5xl aspect-video bg-gradient-to-br from-forex-gold/10 to-forex-teal/10 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 bg-forex-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">▶️</span>
              </div>
              <h3 className="text-white text-xl font-medium">{currentLesson?.title}</h3>
              <p className="text-white/50 mt-2">Duration: {currentLesson?.duration}</p>
            </div>
          </div>
        </div>

        {/* Lesson Info */}
        <div className="bg-forex-navy border-t border-white/10 p-6">
          <h2 className="text-xl font-semibold text-white mb-2">{currentLesson?.title}</h2>
          <p className="text-white/50">Learn the fundamentals of this topic with practical examples.</p>
        </div>
      </div>

      {/* Sidebar */}
      <aside className="w-80 bg-white/5 border-l border-white/10 overflow-y-auto">
        <div className="p-4 border-b border-white/10">
          <h2 className="text-lg font-semibold text-white">Course Content</h2>
          <p className="text-white/50 text-sm mt-1">{allLessons.length} lessons</p>
        </div>

        <div className="divide-y divide-white/5">
          {course.modules.map((module, mIndex) => (
            <div key={mIndex}>
              <div className="px-4 py-3 bg-white/5">
                <h3 className="text-white font-medium text-sm">{module.title}</h3>
              </div>
              <div>
                {module.lessons.map((lesson, lIndex) => {
                  const globalIndex = course.modules
                    .slice(0, mIndex)
                    .reduce((acc, m) => acc + m.lessons.length, 0) + lIndex
                  
                  return (
                    <button
                      key={lesson.id}
                      onClick={() => setActiveLesson(globalIndex)}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                        activeLesson === globalIndex 
                          ? 'bg-forex-gold/20 border-l-2 border-forex-gold' 
                          : 'hover:bg-white/5'
                      }`}
                    >
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                        lesson.completed 
                          ? 'bg-green-500/20 text-green-400' 
                          : activeLesson === globalIndex
                          ? 'bg-forex-gold/20 text-forex-gold'
                          : 'bg-white/10 text-white/50'
                      }`}>
                        {lesson.completed ? '✓' : lIndex + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm truncate ${
                          activeLesson === globalIndex ? 'text-forex-gold' : 'text-white'
                        }`}>
                          {lesson.title}
                        </p>
                        <p className="text-white/30 text-xs">{lesson.duration}</p>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  )
}
