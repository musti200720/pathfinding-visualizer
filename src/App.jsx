import React, { useState, useEffect, useRef, useCallback } from 'react'
import Grid      from './components/Grid'
import Navbar    from './components/Navbar'
import StatsBar  from './components/StatsBar'
import Legend    from './components/Legend'
import Tutorial  from './components/Tutorial'
import {
  createGrid,
  initGridWithStartEnd,
  toggleWall,
  clearPath,
  resetGrid,
  getGridDimensions,
} from './utils/gridHelpers'
import { bfs }      from './algorithms/bfs'
import { dijkstra } from './algorithms/dijkstra'
import { aStar }    from './algorithms/aStar'
import { generateMaze, generateRandomWalls } from './utils/mazeGenerator'

export default function App() {

  const [dimensions, setDimensions]     = useState(getGridDimensions)
  const [grid, setGrid]                 = useState([])
  const [startNode, setStartNode]       = useState(null)
  const [endNode, setEndNode]           = useState(null)
  const [mode, setMode]                 = useState('wall')
  const isMousePressed                  = useRef(false)
  const [selectedAlgo, setSelectedAlgo] = useState('BFS')
  const [isRunning, setIsRunning]       = useState(false)
  const [stats, setStats]               = useState(null)
  const [speed, setSpeed]               = useState('medium')
  const [darkMode, setDarkMode]         = useState(true)

  const speedMap = { slow: 80, medium: 25, fast: 5 }

  // ── Initialize grid ──────────────────────────────────────────
  useEffect(() => {
    const baseGrid = createGrid(dimensions.rows, dimensions.cols)
    const { grid: g, startNode: s, endNode: e } =
      initGridWithStartEnd(baseGrid, dimensions.rows, dimensions.cols)
    setGrid(g)
    setStartNode(s)
    setEndNode(e)
  }, [dimensions])

  // ── Resize handler ───────────────────────────────────────────
  useEffect(() => {
    const handleResize = () => setDimensions(getGridDimensions())
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // ── Dark mode ────────────────────────────────────────────────
  useEffect(() => {
    document.body.style.backgroundColor = darkMode ? '#0f172a' : '#f1f5f9'
  }, [darkMode])

  // ── Mouse Down ───────────────────────────────────────────────
  const handleMouseDown = useCallback((row, col) => {
    if (isRunning) return
    isMousePressed.current = true
    const node = grid[row][col]
    if (node.isStart) { setMode('start'); return }
    if (node.isEnd)   { setMode('end');   return }
    setMode('wall')
    setGrid(prev => toggleWall(prev, row, col))
  }, [grid, isRunning])

  // ── Mouse Enter ──────────────────────────────────────────────
  const handleMouseEnter = useCallback((row, col) => {
    if (!isMousePressed.current || isRunning) return
    const node = grid[row][col]

    if (mode === 'start' && !node.isEnd && !node.isWall) {
      setGrid(prev => {
        const newGrid = prev.map(r => r.map(n => ({ ...n })))
        newGrid[startNode.row][startNode.col].isStart = false
        newGrid[row][col].isStart = true
        return newGrid
      })
      setStartNode({ row, col })
      return
    }
    if (mode === 'end' && !node.isStart && !node.isWall) {
      setGrid(prev => {
        const newGrid = prev.map(r => r.map(n => ({ ...n })))
        newGrid[endNode.row][endNode.col].isEnd = false
        newGrid[row][col].isEnd = true
        return newGrid
      })
      setEndNode({ row, col })
      return
    }
    if (mode === 'wall') {
      setGrid(prev => toggleWall(prev, row, col))
    }
  }, [grid, isRunning, mode, startNode, endNode])

  // ── Mouse Up ─────────────────────────────────────────────────
  const handleMouseUp = useCallback(() => {
    isMousePressed.current = false
    setMode('wall')
  }, [])

  // ── Clear Path ───────────────────────────────────────────────
  const handleClearPath = useCallback(() => {
    setGrid(prev => clearPath(prev))
    setStats(null)
  }, [])

  // ── Clear Walls ──────────────────────────────────────────────
  const handleClearWalls = useCallback(() => {
    setGrid(prev =>
      prev.map(row => row.map(node => ({ ...node, isWall: false })))
    )
  }, [])

  // ── Full Reset ───────────────────────────────────────────────
  const handleReset = useCallback(() => {
    const fresh = resetGrid(
      dimensions.rows, dimensions.cols, startNode, endNode
    )
    setGrid(fresh)
    setStats(null)
  }, [dimensions, startNode, endNode])

  // ── Generate Maze ────────────────────────────────────────────
  const handleMaze = useCallback(() => {
    if (isRunning || !startNode || !endNode) return
    setStats(null)

    const mazeGrid = generateMaze(
      grid.map(row => row.map(node => ({
        ...node, isVisited: false, isPath: false,
      }))),
      startNode, endNode
    )

    const wallNodes = []
    for (let r = 0; r < mazeGrid.length; r++)
      for (let c = 0; c < mazeGrid[0].length; c++)
        if (mazeGrid[r][c].isWall)
          wallNodes.push({ row: r, col: c })

    setGrid(prev =>
      prev.map(row => row.map(node => ({
        ...node, isWall: false, isVisited: false, isPath: false,
      })))
    )

    setIsRunning(true)
    wallNodes.forEach((wall, i) => {
      setTimeout(() => {
        setGrid(prev => {
          const newGrid = prev.map(r => r.map(n => ({ ...n })))
          newGrid[wall.row][wall.col].isWall = true
          return newGrid
        })
        if (i === wallNodes.length - 1) setIsRunning(false)
      }, i * 8)
    })
  }, [grid, isRunning, startNode, endNode])

  // ── Random Walls ─────────────────────────────────────────────
  const handleRandomWalls = useCallback(() => {
    if (isRunning) return
    setStats(null)
    setGrid(prev => generateRandomWalls(clearPath(prev), startNode, endNode))
  }, [isRunning, startNode, endNode])

  // ── Animate Visited ──────────────────────────────────────────
  const animateVisited = (visitedNodes, delay) => {
    return new Promise((resolve) => {
      if (visitedNodes.length === 0) { resolve(); return }
      visitedNodes.forEach((node, i) => {
        setTimeout(() => {
          if (!node.isStart && !node.isEnd) {
            setGrid(prev => {
              const ng = prev.map(r => r.map(n => ({ ...n })))
              ng[node.row][node.col].isVisited = true
              return ng
            })
          }
          if (i === visitedNodes.length - 1) setTimeout(resolve, delay)
        }, i * delay)
      })
    })
  }

  // ── Animate Path ─────────────────────────────────────────────
  const animatePath = (pathNodes) => {
    return new Promise((resolve) => {
      if (pathNodes.length === 0) { resolve(); return }
      pathNodes.forEach((node, i) => {
        setTimeout(() => {
          if (!node.isStart && !node.isEnd) {
            setGrid(prev => {
              const ng = prev.map(r => r.map(n => ({ ...n })))
              ng[node.row][node.col].isPath = true
              return ng
            })
          }
          if (i === pathNodes.length - 1) resolve()
        }, i * 40)
      })
    })
  }

  // ── Run Algorithm ────────────────────────────────────────────
  const handleRun = useCallback(async () => {
    if (isRunning || !startNode || !endNode) return

    setGrid(prev => clearPath(prev))
    setStats(null)
    setIsRunning(true)

    const startTime = performance.now()
    let result

    setGrid(prev => {
      const freshGrid = clearPath(prev)
      if (selectedAlgo === 'BFS')      result = bfs(freshGrid, startNode, endNode)
      if (selectedAlgo === 'Dijkstra') result = dijkstra(freshGrid, startNode, endNode)
      if (selectedAlgo === 'A*')       result = aStar(freshGrid, startNode, endNode)
      return freshGrid
    })

    await new Promise(r => setTimeout(r, 50))

    const { visitedNodesInOrder, shortestPath } = result
    const delay = speedMap[speed]

    await animateVisited(visitedNodesInOrder, delay)
    if (shortestPath.length > 0) await animatePath(shortestPath)

    setStats({
      visited:    visitedNodesInOrder.length,
      pathLength: shortestPath.length,
      time:       Math.round(performance.now() - startTime),
    })

    setIsRunning(false)
  }, [isRunning, startNode, endNode, selectedAlgo, speed])

  // ── Keyboard Shortcuts ────────────────────────────────────────
  useEffect(() => {
    const handleKey = (e) => {
      if (e.code === 'Space') { e.preventDefault(); handleRun() }
      if (e.code === 'KeyR')  handleReset()
      if (e.code === 'KeyC')  handleClearPath()
      if (e.code === 'KeyM')  handleMaze()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handleRun, handleReset, handleClearPath, handleMaze])

  // ── Render ────────────────────────────────────────────────────
  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-300
        ${darkMode ? 'bg-slate-900' : 'bg-slate-100'}`}
      onMouseUp={handleMouseUp}
    >
      <Tutorial />

      <Navbar
        selectedAlgo={selectedAlgo}
        setSelectedAlgo={setSelectedAlgo}
        speed={speed}
        setSpeed={setSpeed}
        onRun={handleRun}
        onClearPath={handleClearPath}
        onClearWalls={handleClearWalls}
        onReset={handleReset}
        onMaze={handleMaze}
        onRandomWalls={handleRandomWalls}
        isRunning={isRunning}
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode(p => !p)}
      />

      {/* Hint */}
      <div className={`text-center py-1.5 text-xs tracking-wide
        ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
        Click = wall &nbsp;·&nbsp; Drag ▶★ = move &nbsp;·&nbsp;
        Space = run &nbsp;·&nbsp; M = maze &nbsp;·&nbsp; R = reset
      </div>

      {/* Grid */}
      <main className="flex-1 flex flex-col">
        {grid.length > 0 && (
          <Grid
            grid={grid}
            onMouseDown={handleMouseDown}
            onMouseEnter={handleMouseEnter}
            onMouseUp={handleMouseUp}
          />
        )}
      </main>

      {/* Legend */}
      <Legend />

      {/* Stats */}
      <StatsBar
        stats={stats}
        selectedAlgo={selectedAlgo}
        isRunning={isRunning}
      />

    </div>
  )
}