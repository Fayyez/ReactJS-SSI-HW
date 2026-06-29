import { DrawingProvider } from './context/Drawingcontext'
import AppRoutes from './routes/AppRoutes'

function App() {
  return (
    <DrawingProvider>
      <AppRoutes />
    </DrawingProvider>
  )
}

export default App
