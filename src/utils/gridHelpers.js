// ─── Node Factory ─────────────────────────────────────────
// Creates one single cell/node on the grid
export const createNode = (row, col) => ({
  row,
  col,
  isStart: false,       // is this the start node?
  isEnd: false,         // is this the end node?
  isWall: false,        // is this a wall?
  isVisited: false,     // has algorithm visited this?
  isPath: false,        // is this on the shortest path?
  distance: Infinity,   // used by Dijkstra
  gCost: 0,             // used by A* (cost from start)
  hCost: 0,             // used by A* (estimated cost to end)
  fCost: 0,             // used by A* (g + h)
  previousNode: null,   // to reconstruct path
  weight: 1,            // node weight (Day 5)
})

// ─── Grid Factory ──────────────────────────────────────────
// Creates a 2D array of nodes (rows x cols)
export const createGrid = (rows, cols) => {
  const grid = []
  for (let r = 0; r < rows; r++) {
    const row = []
    for (let c = 0; c < cols; c++) {
      row.push(createNode(r, c))
    }
    grid.push(row)
  }
  return grid
}

// ─── Place Start & End Nodes ───────────────────────────────
// Puts start node on left side, end node on right side
export const initGridWithStartEnd = (grid, rows, cols) => {
  const newGrid = grid.map(row => row.map(node => ({ ...node })))

  const startRow = Math.floor(rows / 2)
  const startCol = Math.floor(cols / 4)
  const endRow   = Math.floor(rows / 2)
  const endCol   = Math.floor((cols * 3) / 4)

  newGrid[startRow][startCol].isStart = true
  newGrid[endRow][endCol].isEnd       = true

  return {
    grid: newGrid,
    startNode: { row: startRow, col: startCol },
    endNode:   { row: endRow,   col: endCol   },
  }
}

// ─── Toggle Wall ───────────────────────────────────────────
// Turns a node into a wall (or removes wall)
export const toggleWall = (grid, row, col) => {
  const newGrid = grid.map(r => r.map(node => ({ ...node })))
  const node = newGrid[row][col]
  if (!node.isStart && !node.isEnd) {
    node.isWall = !node.isWall
  }
  return newGrid
}

// ─── Clear Path Only ───────────────────────────────────────
// Removes visited/path colors but keeps walls
export const clearPath = (grid) => {
  return grid.map(row =>
    row.map(node => ({
      ...node,
      isVisited: false,
      isPath: false,
      distance: Infinity,
      gCost: 0,
      hCost: 0,
      fCost: 0,
      previousNode: null,
    }))
  )
}

// ─── Full Reset ────────────────────────────────────────────
// Wipes entire grid, keeps start and end position
export const resetGrid = (rows, cols, startNode, endNode) => {
  const grid = createGrid(rows, cols)
  grid[startNode.row][startNode.col].isStart = true
  grid[endNode.row][endNode.col].isEnd       = true
  return grid
}

// ─── Responsive Grid Size ──────────────────────────────────
// Returns different grid sizes based on screen width
export const getGridDimensions = () => {
  const width = window.innerWidth

  if (width < 640)  return { rows: 15, cols: 25 }   // mobile
  if (width < 1024) return { rows: 20, cols: 40 }   // tablet
  return              { rows: 22, cols: 55 }         // desktop
}