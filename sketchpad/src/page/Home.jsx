import Canvas from '../components/Canvas'
import Toolbar from '../components/Toolbar'
import { useCanvas } from '../hooks/useCanvas'

function Home() {
  const { canvasRef, handlers } = useCanvas()

  return (
    <div className="page home-page">
      <h2 className="page__title">Canvas</h2>
      <Toolbar />
      <Canvas ref={canvasRef} {...handlers} />
    </div>
  )
}

export default Home
