import React, { useState, useEffect } from 'react'

const steps = [
  {
    icon:  '▶',
    color: 'text-emerald-400',
    title: 'Place Start Node',
    desc:  'The green ▶ is your starting point. Drag it anywhere on the grid.',
  },
  {
    icon:  '★',
    color: 'text-rose-400',
    title: 'Place End Node',
    desc:  'The red ★ is your destination. Drag it to where you want to go.',
  },
  {
    icon:  '■',
    color: 'text-slate-400',
    title: 'Draw Walls',
    desc:  'Click or drag on empty cells to draw walls. Algorithms will route around them.',
  },
  {
    icon:  '🌀',
    color: 'text-violet-400',
    title: 'Generate a Maze',
    desc:  'Click the Maze button to auto-generate a maze using recursive division.',
  },
  {
    icon:  '▶',
    color: 'text-blue-400',
    title: 'Run an Algorithm',
    desc:  'Pick BFS, Dijkstra, or A* and hit Run. Watch it explore and find the path!',
  },
]

const Tutorial = () => {
  const [visible, setVisible] = useState(false)
  const [step, setStep]       = useState(0)

  // Show tutorial on first visit
  useEffect(() => {
    const seen = localStorage.getItem('pf-tutorial-seen')
    if (!seen) {
      setTimeout(() => setVisible(true), 800)
    }
  }, [])

  const handleClose = () => {
    localStorage.setItem('pf-tutorial-seen', 'true')
    setVisible(false)
  }

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(prev => prev + 1)
    } else {
      handleClose()
    }
  }

  const handlePrev = () => {
    if (step > 0) setStep(prev => prev - 1)
  }

  if (!visible) return null

  const current = steps[step]

  return (
    <>
      {/* ── Backdrop ── */}
      <div
        className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* ── Modal ── */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-slate-800 border border-slate-600 rounded-2xl
                        shadow-2xl w-full max-w-md p-6">

          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-white font-bold text-lg">
              🗺️ Welcome to Pathfinder
            </h2>
            <button
              onClick={handleClose}
              className="text-slate-500 hover:text-white text-2xl leading-none"
            >
              ×
            </button>
          </div>

          {/* Step indicator dots */}
          <div className="flex justify-center gap-2 mb-6">
            {steps.map((_, i) => (
              <button
                key={i}
                onClick={() => setStep(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === step
                    ? 'bg-blue-500 w-6'
                    : 'bg-slate-600 hover:bg-slate-500'
                }`}
              />
            ))}
          </div>

          {/* Step content */}
          <div className="text-center mb-8">
            <div className={`text-5xl mb-4 ${current.color}`}>
              {current.icon}
            </div>
            <h3 className="text-white font-bold text-xl mb-3">
              {current.title}
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              {current.desc}
            </p>
          </div>

          {/* Step counter */}
          <p className="text-center text-slate-600 text-xs mb-4">
            Step {step + 1} of {steps.length}
          </p>

          {/* Navigation buttons */}
          <div className="flex gap-3">
            {step > 0 && (
              <button
                onClick={handlePrev}
                className="flex-1 py-2.5 rounded-xl bg-slate-700
                           hover:bg-slate-600 text-white text-sm font-semibold
                           transition-colors"
              >
                ← Back
              </button>
            )}
            <button
              onClick={handleNext}
              className="flex-1 py-2.5 rounded-xl bg-blue-600
                         hover:bg-blue-500 text-white text-sm font-semibold
                         transition-colors"
            >
              {step === steps.length - 1 ? "Let's Go! 🚀" : 'Next →'}
            </button>
          </div>

          {/* Skip */}
          <button
            onClick={handleClose}
            className="w-full mt-3 text-slate-600 hover:text-slate-400
                       text-xs transition-colors"
          >
            Skip tutorial
          </button>

        </div>
      </div>
    </>
  )
}

export default Tutorial