import React, { memo } from 'react'

const Node = ({
  row,
  col,
  isStart,
  isEnd,
  isWall,
  isVisited,
  isPath,
  onMouseDown,
  onMouseEnter,
  onMouseUp,
}) => {

  const getNodeClass = () => {
    if (isStart)   return 'bg-emerald-400 z-10 node-start-pulse'
    if (isEnd)     return 'bg-rose-500 z-10'
    if (isPath)    return 'node-path'
    if (isVisited) return 'node-visited'
    if (isWall)    return 'bg-slate-600 node-wall'
    return 'bg-slate-800 hover:bg-slate-700'
  }

  const getIcon = () => {
    if (isStart) return '▶'
    if (isEnd)   return '★'
    return null
  }

  return (
    <div
      id={`node-${row}-${col}`}
      className={`
        w-full h-full
        border border-slate-700/30
        flex items-center justify-center
        cursor-pointer select-none
        text-xs font-bold
        ${getNodeClass()}
      `}
      onMouseDown={() => onMouseDown(row, col)}
      onMouseEnter={() => onMouseEnter(row, col)}
      onMouseUp={onMouseUp}
      aria-label={`Node ${row}-${col}
        ${isStart   ? ' start'   : ''}
        ${isEnd     ? ' end'     : ''}
        ${isWall    ? ' wall'    : ''}
        ${isVisited ? ' visited' : ''}
        ${isPath    ? ' path'    : ''}
      `}
    >
      {getIcon()}
    </div>
  )
}

export default memo(Node)