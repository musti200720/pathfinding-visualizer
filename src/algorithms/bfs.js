// ─────────────────────────────────────────────────────────────
// BFS — Breadth First Search
// Works on UNWEIGHTED grids
// Guarantees the SHORTEST path
// Uses a Queue (First In First Out)
// ─────────────────────────────────────────────────────────────

export const bfs = (grid, startNode, endNode) => {
  const visitedNodesInOrder = []   // nodes in the order they were visited
  const queue = []                 // FIFO queue

  const start = grid[startNode.row][startNode.col]
  start.distance = 0
  queue.push(start)

  while (queue.length > 0) {
    // Take the first node from the queue
    const current = queue.shift()

    // Skip walls and already visited nodes
    if (current.isWall)    continue
    if (current.isVisited) continue

    // Mark as visited
    current.isVisited = true
    visitedNodesInOrder.push(current)

    // If we reached the end — stop!
    if (current.row === endNode.row && current.col === endNode.col) {
      return {
        visitedNodesInOrder,
        shortestPath: reconstructPath(grid, endNode),
      }
    }

    // Add all valid neighbours to queue
    const neighbours = getNeighbours(grid, current)
    for (const neighbour of neighbours) {
      if (!neighbour.isVisited && !neighbour.isWall) {
        neighbour.previousNode = current
        queue.push(neighbour)
      }
    }
  }

  // No path found
  return {
    visitedNodesInOrder,
    shortestPath: [],
  }
}

// ─── Get valid neighbours (Up Down Left Right) ────────────────
const getNeighbours = (grid, node) => {
  const neighbours = []
  const { row, col } = node
  const rows = grid.length
  const cols = grid[0].length

  if (row > 0)        neighbours.push(grid[row - 1][col]) // Up
  if (row < rows - 1) neighbours.push(grid[row + 1][col]) // Down
  if (col > 0)        neighbours.push(grid[row][col - 1]) // Left
  if (col < cols - 1) neighbours.push(grid[row][col + 1]) // Right

  return neighbours
}

// ─── Reconstruct path by walking previousNode backwards ───────
export const reconstructPath = (grid, endNode) => {
  const path = []
  let current = grid[endNode.row][endNode.col]

  while (current !== null) {
    path.unshift(current)   // add to front of array
    current = current.previousNode
  }

  return path
}