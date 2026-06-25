import React from 'react'

const StatCard = ({ label, value, color, icon }) => (
  <div className="flex flex-col items-center justify-center
                  bg-slate-800 border border-slate-700
                  rounded-xl px-5 py-3 min-w-[100px]">
    <span className="text-xl mb-1">{icon}</span>
    <span className={`text-lg font-bold font-mono ${color}`}>
      {value ?? '—'}
    </span>
    <span className="text-slate-500 text-xs mt-0.5">{label}</span>
  </div>
)

const StatsBar = ({ stats, selectedAlgo, isRunning }) => {
  return (
    <div className="flex flex-wrap justify-center items-center
                    gap-3 px-4 py-4
                    bg-slate-900 border-t border-slate-700">

      {/* ── Stat Cards ── */}
      <StatCard
        icon="🔵"
        label="Nodes Visited"
        value={isRunning ? '...' : stats?.visited}
        color="text-blue-400"
      />
      <StatCard
        icon="🟡"
        label="Path Length"
        value={isRunning ? '...' : stats?.pathLength}
        color="text-yellow-400"
      />
      <StatCard
        icon="⏱️"
        label="Time (ms)"
        value={isRunning ? '...' : stats?.time}
        color="text-emerald-400"
      />
      <StatCard
        icon="🧠"
        label="Algorithm"
        value={selectedAlgo}
        color="text-violet-400"
      />

      {/* ── No path warning ── */}
      {stats && stats.pathLength === 0 && !isRunning && (
        <div className="w-full text-center mt-1">
          <span className="text-rose-400 text-sm font-semibold">
            ⚠️ No path found — try removing some walls
          </span>
        </div>
      )}

      {/* ── Success message ── */}
      {stats && stats.pathLength > 0 && !isRunning && (
        <div className="w-full text-center mt-1">
          <span className="text-emerald-400 text-sm font-semibold">
            ✅ Shortest path found in {stats.time}ms
          </span>
        </div>
      )}

    </div>
  )
}

export default StatsBar