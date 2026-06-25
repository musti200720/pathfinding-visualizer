// ─────────────────────────────────────────────────────────────
// A* (A STAR) ALGORITHM
// Works on WEIGHTED grids
// Guarantees SHORTEST path
// FASTEST of the three — uses heuristic to guide search
// heuristic = Manhattan Distance
//   h = |row - endRow| + |col - endCol|
// ─────────────────────────────────────────────────────────────

export const aStar = (grid, startNode, endNode) => {
  const visitedNodesInOrder = []

  const start = grid[startNode.row][startNode.col]
  const end   = grid[endNode.row][endNode.col]

  // openSet = nodes to be evaluated
  const openSet = []

  // Initialize start node costs
  start.gCost = 0
  start.hCost = heuristic(start, end)
  start.fCost = start.gCost + start.hCost

  openSet.push(start)

  while (openSet.length > 0) {
    // Sort by fCost — pick node with lowest fCost
    sortByFCost(openSet)
    const current = openSet.shift()

    // Skip walls and already visited
    if (current.isWall)    continue
    if (current.isVisited) continue

    // Mark visited
    current.isVisited = true
    visitedNodesInOrder.push(current)

    // Reached the end!
    if (current.row === end.row && current.col === end.col) {
      return {
        visitedNodesInOrder,
        shortestPath: reconstructPath(grid, endNode),
      }
    }

    // Check all neighbours
    const neighbours = getNeighbours(grid, current)
    for (const neighbour of neighbours) {
      if (neighbour.isVisited || neighbour.isWall) continue

      // Calculate tentative gCost through current node
      const tentativeG = current.gCost + neighbour.weight

      if (tentativeG < neighbour.gCost || neighbour.gCost === 0) {
        // This path to neighbour is better
        neighbour.previousNode = current
        neighbour.gCost = tentativeG
        neighbour.hCost = heuristic(neighbour, end)
        neighbour.fCost = neighbour.gCost + neighbour.hCost

        if (!openSet.includes(neighbour)) {
          openSet.push(neighbour)
        }
      }
    }
  }

  // No path found
  return {
    visitedNodesInOrder,
    shortestPath: [],
  }
}

// ─── Manhattan Distance Heuristic ────────────────────────────
// Estimates how far a node is from the end
const heuristic = (nodeA, nodeB) => {
  return (
    Math.abs(nodeA.row - nodeB.row) +
    Math.abs(nodeA.col - nodeB.col)
  )
}

// ─── Sort open set by fCost ───────────────────────────────────
const sortByFCost = (nodes) => {
  nodes.sort((a, b) => {
    if (a.fCost !== b.fCost) return a.fCost - b.fCost
    return a.hCost - b.hCost   // tie-break by hCost
  })
}

// ─── Get valid neighbours ─────────────────────────────────────
const getNeighbours = (grid, node) => {
  const neighbours = []
  const { row, col } = node
  const rows = grid.length
  const cols = grid[0].length

  if (row > 0)        neighbours.push(grid[row - 1][col])
  if (row < rows - 1) neighbours.push(grid[row + 1][col])
  if (col > 0)        neighbours.push(grid[row][col - 1])
  if (col < cols - 1) neighbours.push(grid[row][col + 1])

  return neighbours
}

// ─── Reconstruct path ─────────────────────────────────────────
const reconstructPath = (grid, endNode) => {
  const path = []
  let current = grid[endNode.row][endNode.col]

  while (current !== null) {
    path.unshift(current)
    current = current.previousNode
  }

  return path
}