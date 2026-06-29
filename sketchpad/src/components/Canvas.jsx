import { forwardRef } from 'react'

const Canvas = forwardRef(function Canvas({ onMouseDown, onMouseMove, onMouseUp, onMouseLeave }, ref) {
  return (
    <div className="canvas-container">
      <canvas
        ref={ref}
        width={800}
        height={600}
        className="drawing-canvas"
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseLeave}
      />
    </div>
  )
})

export default Canvas
