export function getCanvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect()
  const scaleX = canvas.width / rect.width
  const scaleY = canvas.height / rect.height
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  }
}

export function captureSnapshot(canvas) {
  return canvas.toDataURL('image/png')
}

export function restoreSnapshot(canvas, dataUrl) {
  return new Promise((resolve, reject) => {
    const ctx = canvas.getContext('2d')
    const img = new Image()
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, 0, 0)
      resolve()
    }
    img.onerror = reject
    img.src = dataUrl
  })
}

export function fillCanvasWhite(canvas) {
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
}

const STORAGE_KEY = 'sketchpad-drawing'

export function saveDrawing(dataUrl) {
  localStorage.setItem(STORAGE_KEY, dataUrl)
}

export function loadDrawing() {
  return localStorage.getItem(STORAGE_KEY)
}

export function clearStoredDrawing() {
  localStorage.removeItem(STORAGE_KEY)
}

export function downloadCanvasAsPNG(canvas, filename = 'sketchpad.png') {
  const link = document.createElement('a')
  link.download = filename
  link.href = canvas.toDataURL('image/png')
  link.click()
}
