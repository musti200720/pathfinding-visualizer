// ─────────────────────────────────────────────────────────────
// DIJKSTRA'S ALGORITHM
// Works on WEIGHTED grids
// Guarantees the SHORTEST path
// Uses a Priority Queue (sorted by distance)
// ─────────────────────────────────────────────────────────────

export const dijkstra = (grid, startNode, endNode) => {
  const visitedNodesInOrder = []
  const allNodes = getAllNodes(grid)

  // Set start node distance to 0
  const start = grid[startNode.row][startNode.col]
  start.distance = 0

  while (allNodes.length > 0) {
    // Sort by distance — closest node first (acts as priority queue)
    sortByDistance(allNodes)

    // Take the closest node
    const closest = allNodes.shift()

    // Skip walls
    if (closest.isWall) continue

    // If closest distance is Infinity — no path exists
    if (closest.distance === Infinity) {
      return {
        visitedNodesInOrder,
        shortestPath: [],
      }
    }

    // Mark as visited
    closest.isVisited = true
    visitedNodesInOrder.push(closest)

    // If we reached the end — stop!
    if (closest.row === endNode.row && closest.col === endNode.col) {
      return {
        visitedNodesInOrder,
        shortestPath: reconstructPath(grid, endNode),
      }
    }

    // Update distances of neighbours
    updateNeighbours(grid, closest)
  }

  return {
    visitedNodesInOrder,
    shortestPath: [],
  }
}

// ─── Sort nodes by distance ───────────────────────────────────
const sortByDistance = (nodes) => {
  nodes.sort((a, b) => a.distance - b.distance)
}

// ─── Get all nodes as flat array ──────────────────────────────
const getAllNodes = (grid) => {
  const nodes = []
  for (const row of grid) {
    for (const node of row) {
      nodes.push(node)
    }
  }
  return nodes
}

// ─── Update neighbour distances ───────────────────────────────
const updateNeighbours = (grid, node) => {
  const neighbours = getNeighbours(grid, node)
  for (const neighbour of neighbours) {
    if (!neighbour.isVisited) {
      // weight = 1 for normal nodes, higher for weighted nodes (Day 5)
      const newDistance = node.distance + neighbour.weight
      if (newDistance < neighbour.distance) {
        neighbour.distance     = newDistance
        neighbour.previousNode = node
      }
    }
  }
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

// ─── Reconstruct shortest path ────────────────────────────────
const reconstructPath = (grid, endNode) => {
  const path = []
  let current = grid[endNode.row][endNode.col]

  while (current !== null) {
    path.unshift(current)
    current = current.previousNode
  }

  return path
}