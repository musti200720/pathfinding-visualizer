import React from 'react'
import Node from './Node'

const Grid = ({ grid, onMouseDown, onMouseEnter, onMouseUp }) => {
  const rows = grid.length
  const cols = grid[0]?.length ?? 0

  return (
    <div className="flex justify-center items-center
                    px-1 py-2 w-full h-full">
      <div
        className="border border-slate-700 shadow-2xl rounded-sm overflow-hidden"
        style={{
          display:             'grid',
          gridTemplateRows:    `repeat(${rows}, 1fr)`,
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          width:               '100%',
          maxWidth:            '1100px',
          aspectRatio:         `${cols} / ${rows}`,
        }}
        // Prevent context menu on right click while drawing
        onContextMenu={(e) => e.preventDefault()}
      >
        {grid.map((row, rowIdx) =>
          row.map((node, colIdx) => (
            <Node
              key={`${rowIdx}-${colIdx}`}
              row={rowIdx}
              col={colIdx}
              isStart={node.isStart}
              isEnd={node.isEnd}
              isWall={node.isWall}
              isVisited={node.isVisited}
              isPath={node.isPath}
              onMouseDown={onMouseDown}
              onMouseEnter={onMouseEnter}
              onMouseUp={onMouseUp}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default Grid