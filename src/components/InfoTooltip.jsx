import React, { useState } from 'react'

const algoInfo = {
  BFS: {
    full:       'Breadth First Search',
    time:       'O(V + E)',
    space:      'O(V)',
    weighted:   false,
    shortest:   true,
    description:
      'Explores all nodes level by level using a queue. ' +
      'Guarantees the shortest path on unweighted grids. ' +
      'Great for finding minimum hops.',
    color: 'blue',
  },
  Dijkstra: {
    full:       "Dijkstra's Algorithm",
    time:       'O((V + E) log V)',
    space:      'O(V)',
    weighted:   true,
    shortest:   true,
    description:
      'Uses a priority queue to always expand the closest node. ' +
      'Handles weighted nodes and guarantees the shortest path. ' +
      'The gold standard for weighted pathfinding.',
    color: 'yellow',
  },
  'A*': {
    full:       'A* Search',
    time:       'O(E log V)',
    space:      'O(V)',
    weighted:   true,
    shortest:   true,
    description:
      'Uses a heuristic (Manhattan distance) to guide the search ' +
      'toward the end node. Much faster than Dijkstra in practice. ' +
      'The best algorithm for most pathfinding problems.',
    color: 'emerald',
  },
}

const colorMap = {
  blue:    { badge: 'bg-blue-900 text-blue-300',    border: 'border-blue-700' },
  yellow:  { badge: 'bg-yellow-900 text-yellow-300', border: 'border-yellow-700' },
  emerald: { badge: 'bg-emerald-900 text-emerald-300', border: 'border-emerald-700' },
}

const InfoTooltip = ({ selectedAlgo }) => {
  const [open, setOpen] = useState(false)
  const info  = algoInfo[selectedAlgo]
  const color = colorMap[info.color]

  return (
    <div className="relative">

      {/* ── Info Button ── */}
      <button
        onClick={() => setOpen(prev => !prev)}
        className="w-7 h-7 rounded-full bg-slate-700 hover:bg-slate-600
                   text-slate-300 text-sm font-bold
                   border border-slate-600 transition-colors"
        title="Algorithm info"
      >
        ?
      </button>

      {/* ── Tooltip Panel ── */}
      {open && (
        <div className={`
          absolute top-10 right-0 z-50 w-72
          bg-slate-800 border ${color.border}
          rounded-xl shadow-2xl p-4
        `}>

          {/* Header */}
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-white font-bold text-sm">{info.full}</p>
              <p className="text-slate-400 text-xs">{selectedAlgo}</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-slate-500 hover:text-white text-lg leading-none"
            >
              ×
            </button>
          </div>

          {/* Description */}
          <p className="text-slate-300 text-xs leading-relaxed mb-3">
            {info.description}
          </p>

          {/* Badges */}
          <div className="flex flex-wrap gap-2 mb-3">
            <span className={`text-xs px-2 py-1 rounded-full ${color.badge}`}>
              Time: {info.time}
            </span>
            <span className={`text-xs px-2 py-1 rounded-full ${color.badge}`}>
              Space: {info.space}
            </span>
            <span className={`text-xs px-2 py-1 rounded-full
              ${info.weighted
                ? 'bg-green-900 text-green-300'
                : 'bg-slate-700 text-slate-400'}`}>
              {info.weighted ? '✓ Weighted' : '✗ Unweighted'}
            </span>
            <span className="text-xs px-2 py-1 rounded-full
                             bg-green-900 text-green-300">
              ✓ Shortest Path
            </span>
          </div>

          {/* Tip */}
          <div className="bg-slate-900 rounded-lg p-2 text-xs text-slate-400">
            💡 Press <kbd className="bg-slate-700 px-1.5 py-0.5 rounded text-white">Space</kbd> to run
          </div>

        </div>
      )}
    </div>
  )
}

export default InfoTooltip