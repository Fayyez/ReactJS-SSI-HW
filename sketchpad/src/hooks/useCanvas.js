import { useRef, useEffect, useCallback } from 'react'
import { getCanvasPoint } from '../utils/canvasUtils'
import { useDrawing } from '../context/Drawingcontext'

export function useCanvas() {
  const isDrawing = useRef(false)
  const {
    canvasRef,
    tool,
    brushColor,
    brushSize,
    pushSnapshot,
    initializeCanvas,
    setSaveStatus,
  } = useDrawing()

  useEffect(() => {
    initializeCanvas()
  }, [initializeCanvas])

  const applyToolSettings = useCallback(
    (ctx) => {
      ctx.lineWidth = brushSize
      if (tool === 'eraser') {
        ctx.globalCompositeOperation = 'destination-out'
        ctx.strokeStyle = 'rgba(0,0,0,1)'
      } else {
        ctx.globalCompositeOperation = 'source-over'
        ctx.strokeStyle = brushColor
      }
    },
    [tool, brushColor, brushSize],
  )

  const startDrawing = useCallback(
    (event) => {
      const canvas = canvasRef.current
      if (!canvas) return
      const ctx = canvas.getContext('2d')
      const { x, y } = getCanvasPoint(canvas, event)
      isDrawing.current = true
      applyToolSettings(ctx)
      ctx.beginPath()
      ctx.moveTo(x, y)
    },
    [canvasRef, applyToolSettings],
  )

  const draw = useCallback(
    (event) => {
      if (!isDrawing.current) return
      const canvas = canvasRef.current
      if (!canvas) return
      const ctx = canvas.getContext('2d')
      const { x, y } = getCanvasPoint(canvas, event)
      applyToolSettings(ctx)
      ctx.lineTo(x, y)
      ctx.stroke()
    },
    [canvasRef, applyToolSettings],
  )

  const stopDrawing = useCallback(() => {
    if (!isDrawing.current) return
    isDrawing.current = false
    setSaveStatus('saving')
    pushSnapshot()
  }, [pushSnapshot, setSaveStatus])

  return {
    canvasRef,
    handlers: {
      onMouseDown: startDrawing,
      onMouseMove: draw,
      onMouseUp: stopDrawing,
      onMouseLeave: stopDrawing,
    },
  }
}
