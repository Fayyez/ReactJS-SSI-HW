import { createContext, useContext, useState, useRef, useCallback, useMemo, useEffect } from 'react'
import {
  captureSnapshot,
  restoreSnapshot,
  fillCanvasWhite,
  saveDrawing,
  loadDrawing,
  clearStoredDrawing,
  downloadCanvasAsPNG,
} from '../utils/canvasUtils'

const DrawingContext = createContext(null)

const MAX_HISTORY = 50

function trimHistory(history, index) {
  if (history.length <= MAX_HISTORY) {
    return { history, index }
  }
  const overflow = history.length - MAX_HISTORY
  return {
    history: history.slice(overflow),
    index: index - overflow,
  }
}

export function DrawingProvider({ children }) {
  const canvasRef = useRef(null)
  const initializedCanvas = useRef(null)
  const [tool, setTool] = useState('brush')
  const [brushColor, setBrushColor] = useState('#000000')
  const [brushSize, setBrushSize] = useState(5)
  const [historyState, setHistoryState] = useState({ history: [], index: -1 })
  const [saveStatus, setSaveStatus] = useState('saved')
  const historyStateRef = useRef(historyState)

  useEffect(() => {
    historyStateRef.current = historyState
  }, [historyState])

  const { history, index: historyIndex } = historyState

  const pushSnapshot = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const snapshot = captureSnapshot(canvas)
    setHistoryState(({ history: prev, index }) => {
      const truncated = prev.slice(0, index + 1)
      const next = [...truncated, snapshot]
      return trimHistory(next, next.length - 1)
    })
    saveDrawing(snapshot)
    setSaveStatus('saved')
  }, [])

  const undo = useCallback(async () => {
    if (historyIndex <= 0) return
    const canvas = canvasRef.current
    if (!canvas) return

    const newIndex = historyIndex - 1
    const snapshot = history[newIndex]
    await restoreSnapshot(canvas, snapshot)
    setHistoryState((prev) => ({ ...prev, index: newIndex }))
    saveDrawing(snapshot)
    setSaveStatus('saved')
  }, [history, historyIndex])

  const redo = useCallback(async () => {
    if (historyIndex >= history.length - 1) return
    const canvas = canvasRef.current
    if (!canvas) return

    const newIndex = historyIndex + 1
    const snapshot = history[newIndex]
    await restoreSnapshot(canvas, snapshot)
    setHistoryState((prev) => ({ ...prev, index: newIndex }))
    saveDrawing(snapshot)
    setSaveStatus('saved')
  }, [history, historyIndex])

  const clearCanvas = useCallback(async () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const beforeClear = captureSnapshot(canvas)
    fillCanvasWhite(canvas)
    const afterClear = captureSnapshot(canvas)

    setHistoryState(({ history: prev, index }) => {
      const truncated = prev.slice(0, index + 1)
      const next = [...truncated, beforeClear, afterClear]
      return trimHistory(next, next.length - 1)
    })
    saveDrawing(afterClear)
    setSaveStatus('saved')
  }, [])

  const downloadPNG = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    downloadCanvasAsPNG(canvas)
  }, [])

  const initializeCanvas = useCallback(async () => {
    const canvas = canvasRef.current
    if (!canvas || initializedCanvas.current === canvas) return
    initializedCanvas.current = canvas

    const ctx = canvas.getContext('2d')
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'

    const { history: existingHistory, index: existingIndex } = historyStateRef.current
    if (existingHistory.length > 0) {
      await restoreSnapshot(canvas, existingHistory[existingIndex])
      setSaveStatus('saved')
      return
    }

    const saved = loadDrawing()
    if (saved) {
      await restoreSnapshot(canvas, saved)
      setHistoryState({ history: [saved], index: 0 })
    } else {
      fillCanvasWhite(canvas)
      const snapshot = captureSnapshot(canvas)
      setHistoryState({ history: [snapshot], index: 0 })
    }
    setSaveStatus('saved')
  }, [])

  const resetDrawing = useCallback(async () => {
    const canvas = canvasRef.current
    if (!canvas) return

    clearStoredDrawing()
    fillCanvasWhite(canvas)
    const snapshot = captureSnapshot(canvas)
    setHistoryState({ history: [snapshot], index: 0 })
    setSaveStatus('saved')
  }, [])

  const canUndo = historyIndex > 0
  const canRedo = historyIndex < history.length - 1

  const value = useMemo(
    () => ({
      canvasRef,
      tool,
      setTool,
      brushColor,
      setBrushColor,
      brushSize,
      setBrushSize,
      pushSnapshot,
      undo,
      redo,
      clearCanvas,
      downloadPNG,
      initializeCanvas,
      resetDrawing,
      canUndo,
      canRedo,
      saveStatus,
      setSaveStatus,
    }),
    [
      tool,
      brushColor,
      brushSize,
      pushSnapshot,
      undo,
      redo,
      clearCanvas,
      downloadPNG,
      initializeCanvas,
      resetDrawing,
      canUndo,
      canRedo,
      saveStatus,
    ],
  )

  return <DrawingContext.Provider value={value}>{children}</DrawingContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useDrawing() {
  const context = useContext(DrawingContext)
  if (!context) {
    throw new Error('useDrawing must be used within a DrawingProvider')
  }
  return context
}
