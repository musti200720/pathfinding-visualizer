import React from 'react'
import InfoTooltip from './InfoTooltip'

const Navbar = ({
  selectedAlgo,
  setSelectedAlgo,
  speed,
  setSpeed,
  onRun,
  onClearPath,
  onClearWalls,
  onReset,
  onMaze,
  onRandomWalls,
  isRunning,
  darkMode,
  toggleDarkMode,
}) => {

  const btnBase = `
    px-4 py-2 rounded-lg font-semibold text-sm
    transition-all duration-200
    disabled:opacity-40 disabled:cursor-not-allowed
  `

  return (
    <nav className="bg-slate-900 border-b border-slate-700 px-4 py-3 shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-3">

        {/* Logo */}
        <div className="flex items-center gap-2 mr-2">
          <span className="text-2xl">🗺️</span>
          <span className="text-white font-bold text-lg tracking-tight hidden sm:block">
            Pathfinder
          </span>
        </div>

        {/* Algorithm Dropdown */}
        <div className="flex items-center gap-2">
          <label className="text-slate-400 text-sm">Algo:</label>
          <select
            value={selectedAlgo}
            onChange={(e) => setSelectedAlgo(e.target.value)}
            disabled={isRunning}
            className="bg-slate-700 text-white text-sm px-3 py-2 rounded-lg
                       border border-slate-600 focus:outline-none
                       focus:ring-2 focus:ring-blue-500 disabled:opacity-40"
          >
            <option value="BFS">BFS</option>
            <option value="Dijkstra">Dijkstra</option>
            <option value="A*">A*</option>
          </select>
        </div>

        {/* Info Tooltip */}
        <InfoTooltip selectedAlgo={selectedAlgo} />

        {/* Speed Dropdown */}
        <div className="flex items-center gap-2">
          <label className="text-slate-400 text-sm">Speed:</label>
          <select
            value={speed}
            onChange={(e) => setSpeed(e.target.value)}
            disabled={isRunning}
            className="bg-slate-700 text-white text-sm px-3 py-2 rounded-lg
                       border border-slate-600 focus:outline-none
                       focus:ring-2 focus:ring-blue-500 disabled:opacity-40"
          >
            <option value="slow">Slow</option>
            <option value="medium">Medium</option>
            <option value="fast">Fast</option>
          </select>
        </div>

        {/* Divider */}
        <div className="h-6 w-px bg-slate-600 hidden sm:block" />

        {/* Run */}
        <button
          onClick={onRun}
          disabled={isRunning}
          className={`${btnBase} bg-blue-600 hover:bg-blue-500 text-white shadow`}
        >
          {isRunning ? '⏳ Running...' : '▶ Run'}
        </button>

        {/* Maze */}
        <button
          onClick={onMaze}
          disabled={isRunning}
          className={`${btnBase} bg-violet-700 hover:bg-violet-600 text-white`}
        >
          🌀 Maze
        </button>

        {/* Random */}
        <button
          onClick={onRandomWalls}
          disabled={isRunning}
          className={`${btnBase} bg-slate-700 hover:bg-slate-600 text-slate-200`}
        >
          🎲 Random
        </button>

        {/* Clear Path */}
        <button
          onClick={onClearPath}
          disabled={isRunning}
          className={`${btnBase} bg-slate-700 hover:bg-slate-600 text-slate-200`}
        >
          Clear Path
        </button>

        {/* Clear Walls */}
        <button
          onClick={onClearWalls}
          disabled={isRunning}
          className={`${btnBase} bg-slate-700 hover:bg-slate-600 text-slate-200`}
        >
          Clear Walls
        </button>

        {/* Reset */}
        <button
          onClick={onReset}
          disabled={isRunning}
          className={`${btnBase} bg-rose-700 hover:bg-rose-600 text-white`}
        >
          Reset
        </button>

        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className={`${btnBase} bg-slate-700 hover:bg-slate-600 text-slate-200 ml-auto`}
          title="Toggle theme"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>

      </div>
    </nav>
  )
}

export default Navbar