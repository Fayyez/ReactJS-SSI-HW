import { useDrawing } from '../context/Drawingcontext'

function Toolbar() {
  const { tool, setTool, brushColor, setBrushColor, brushSize, setBrushSize } = useDrawing()

  return (
    <div className="toolbar">
      <div className="toolbar__group">
        <span className="toolbar__label">Tool</span>
        <div className="toolbar__buttons">
          <button
            type="button"
            className={`toolbar__btn ${tool === 'brush' ? 'active' : ''}`}
            onClick={() => setTool('brush')}
          >
            Brush
          </button>
          <button
            type="button"
            className={`toolbar__btn ${tool === 'eraser' ? 'active' : ''}`}
            onClick={() => setTool('eraser')}
          >
            Eraser
          </button>
        </div>
      </div>

      {tool === 'brush' && (
        <div className="toolbar__group">
          <label className="toolbar__label" htmlFor="color-picker">
            Color
          </label>
          <input
            id="color-picker"
            type="color"
            value={brushColor}
            onChange={(e) => setBrushColor(e.target.value)}
            className="toolbar__color"
          />
        </div>
      )}

      <div className="toolbar__group">
        <label className="toolbar__label" htmlFor="brush-size">
          Size: {brushSize}px
        </label>
        <input
          id="brush-size"
          type="range"
          min={1}
          max={50}
          value={brushSize}
          onChange={(e) => setBrushSize(Number(e.target.value))}
          className="toolbar__range"
        />
      </div>
    </div>
  )
}

export default Toolbar
