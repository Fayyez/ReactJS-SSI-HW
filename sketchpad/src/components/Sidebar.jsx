import { useDrawing } from '../context/Drawingcontext'

function Sidebar() {
  const { undo, redo, clearCanvas, downloadPNG, canUndo, canRedo, saveStatus } = useDrawing()

  return (
    <aside className="sidebar">
      <h2 className="sidebar__heading">Actions</h2>
      <div className="sidebar__actions">
        <button type="button" className="sidebar__btn" onClick={undo} disabled={!canUndo}>
          Undo
        </button>
        <button type="button" className="sidebar__btn" onClick={redo} disabled={!canRedo}>
          Redo
        </button>
        <button type="button" className="sidebar__btn" onClick={clearCanvas}>
          Clear Canvas
        </button>
        <button type="button" className="sidebar__btn sidebar__btn--primary" onClick={downloadPNG}>
          Download PNG
        </button>
        <p className="sidebar__status">
          {saveStatus === 'saving' ? 'Saving…' : 'Saved'}
        </p>
      </div>
    </aside>
  )
}

export default Sidebar
