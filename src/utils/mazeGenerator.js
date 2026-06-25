// ─────────────────────────────────────────────────────────────
// RECURSIVE DIVISION MAZE GENERATOR
// Divides the grid into chambers with walls
// Cuts one random passage in each wall
// Recurses until chambers are too small
// ─────────────────────────────────────────────────────────────

export const generateMaze = (grid, startNode, endNode) => {
  // Step 1: Start with all nodes as open (no walls)
  const newGrid = grid.map(row =>
    row.map(node => ({ ...node, isWall: false }))
  )

  const rows = newGrid.length
  const cols = newGrid[0].length

  // Step 2: Add border walls
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (r === 0 || r === rows - 1 || c === 0 || c === cols - 1) {
        newGrid[r][c].isWall = true
      }
    }
  }

  // Step 3: Run recursive division
  divide(newGrid, 1, rows - 2, 1, cols - 2, chooseOrientation(rows - 2, cols - 2))

  // Step 4: Make sure start and end are always open
  newGrid[startNode.row][startNode.col].isWall = false
  newGrid[endNode.row][endNode.col].isWall     = false

  // Step 5: Open neighbours of start and end so path always exists
  openNeighbour(newGrid, startNode, rows, cols)
  openNeighbour(newGrid, endNode, rows, cols)

  return newGrid
}

// ─── Main recursive division function ─────────────────────────
const divide = (grid, rowStart, rowEnd, colStart, colEnd, orientation) => {
  // Base case: chamber too small to divide
  if (rowEnd - rowStart < 2 || colEnd - colStart < 2) return

  const horizontal = orientation === 'horizontal'

  if (horizontal) {
    // Choose a random row to place a horizontal wall
    const wallRow     = randomEven(rowStart, rowEnd)
    // Choose a random column for the passage gap
    const passageCol  = randomOdd(colStart, colEnd)

    // Draw horizontal wall across the chamber
    for (let c = colStart; c <= colEnd; c++) {
      if (c !== passageCol) {
        grid[wallRow][c].isWall = true
      }
    }

    // Recurse on top and bottom chambers
    divide(grid, rowStart, wallRow - 1, colStart, colEnd, chooseOrientation(wallRow - 1 - rowStart, colEnd - colStart))
    divide(grid, wallRow + 1, rowEnd,   colStart, colEnd, chooseOrientation(rowEnd - wallRow - 1, colEnd - colStart))

  } else {
    // Choose a random column to place a vertical wall
    const wallCol    = randomEven(colStart, colEnd)
    // Choose a random row for the passage gap
    const passageRow = randomOdd(rowStart, rowEnd)

    // Draw vertical wall across the chamber
    for (let r = rowStart; r <= rowEnd; r++) {
      if (r !== passageRow) {
        grid[r][wallCol].isWall = true
      }
    }

    // Recurse on left and right chambers
    divide(grid, rowStart, rowEnd, colStart, wallCol - 1,  chooseOrientation(rowEnd - rowStart, wallCol - 1 - colStart))
    divide(grid, rowStart, rowEnd, wallCol + 1, colEnd,    chooseOrientation(rowEnd - rowStart, colEnd - wallCol - 1))
  }
}

// ─── Choose orientation based on chamber shape ────────────────
const chooseOrientation = (height, width) => {
  if (width < height) return 'horizontal'
  if (height < width) return 'vertical'
  return Math.random() < 0.5 ? 'horizontal' : 'vertical'
}

// ─── Random even number in range (for wall placement) ─────────
const randomEven = (min, max) => {
  const evens = []
  for (let i = min; i <= max; i++) {
    if (i % 2 === 0) evens.push(i)
  }
  if (evens.length === 0) return min
  return evens[Math.floor(Math.random() * evens.length)]
}

// ─── Random odd number in range (for passage placement) ───────
const randomOdd = (min, max) => {
  const odds = []
  for (let i = min; i <= max; i++) {
    if (i % 2 !== 0) odds.push(i)
  }
  if (odds.length === 0) return min
  return odds[Math.floor(Math.random() * odds.length)]
}

// ─── Open one neighbour of a node (ensure path exists) ────────
const openNeighbour = (grid, node, rows, cols) => {
  const { row, col } = node
  const directions = [
    [-1, 0], [1, 0], [0, -1], [0, 1]
  ]
  for (const [dr, dc] of directions) {
    const nr = row + dr
    const nc = col + dc
    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
      grid[nr][nc].isWall = false
      break
    }
  }
}

// ─────────────────────────────────────────────────────────────
// RANDOM WALLS GENERATOR (simpler alternative)
// Randomly places walls with ~30% density
// ─────────────────────────────────────────────────────────────
export const generateRandomWalls = (grid, startNode, endNode) => {
  return grid.map(row =>
    row.map(node => {
      if (node.isStart || node.isEnd) return node
      return {
        ...node,
        isWall: Math.random() < 0.30,
      }
    })
  )
}