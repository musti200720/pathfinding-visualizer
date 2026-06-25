import React from 'react'

const items = [
  { color: 'bg-emerald-400',                       label: 'Start'    },
  { color: 'bg-rose-500',                          label: 'End'      },
  { color: 'bg-slate-600',                         label: 'Wall'     },
  { color: 'bg-blue-700',                          label: 'Visited'  },
  { color: 'bg-yellow-300',                        label: 'Path'     },
  { color: 'bg-slate-800 border border-slate-600', label: 'Unvisited'},
]

const Legend = () => {
  return (
    <div className="flex flex-wrap justify-center items-center gap-4
                    px-4 py-2 bg-slate-900 border-t border-slate-700">
      {items.map(({ color, label }) => (
        <div key={label} className="flex items-center gap-1.5">
          <div className={`w-3.5 h-3.5 rounded ${color}`} />
          <span className="text-slate-400 text-xs">{label}</span>
        </div>
      ))}
    </div>
  )
}

export default Legend