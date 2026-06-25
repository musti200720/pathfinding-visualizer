# 🗺️ Pathfinding Visualizer

An interactive web-based tool that visualizes popular pathfinding 
algorithms on a dynamic grid. Watch in real time as algorithms 
explore nodes and discover the shortest path between two points.

## 🚀 Live Demo
soon

## ✨ Features
- **3 Algorithms** — BFS, Dijkstra, A* with step-by-step animation
- **Maze Generator** — Recursive division with animated wall drawing
- **Random Walls** — Scatter walls with adjustable density
- **Drag Nodes** — Move start and end nodes freely on the grid
- **Speed Control** — Slow, Medium, Fast animation speeds
- **Live Stats** — Nodes visited, path length, time taken
- **Algorithm Info** — Time complexity and description for each algo
- **Tutorial** — First-time onboarding guide
- **Dark/Light Mode** — Theme toggle
- **Keyboard Shortcuts** — Space, R, C, M keys
- **Fully Responsive** — Works on mobile, tablet, desktop

## 🧠 Algorithms

| Algorithm | Weighted | Shortest Path | Speed |
|-----------|----------|---------------|-------|
| BFS       | ❌       | ✅            | Fast  |
| Dijkstra  | ✅       | ✅            | Medium|
| A*        | ✅       | ✅            | Fastest|

## 🛠️ Tech Stack
- **React** — Component based UI
- **Vite** — Build tool and dev server
- **Tailwind CSS** — Utility first styling
- **Vercel** — Deployment and hosting

## 📁 Project Structure
src/
├── algorithms/     BFS, Dijkstra, A*
├── components/     Grid, Node, Navbar, StatsBar, Tutorial
├── utils/          Grid helpers, Maze generator
└── App.jsx         Main controller

## ⌨️ Keyboard Shortcuts
| Key   | Action         |
|-------|----------------|
| Space | Run algorithm  |
| R     | Reset grid     |
| C     | Clear path     |
| M     | Generate maze  |

## 🏃 Run Locally
git clone https://github.com/YOUR_USERNAME/pathfinding-visualizer
cd pathfinding-visualizer
npm install
npm run dev
