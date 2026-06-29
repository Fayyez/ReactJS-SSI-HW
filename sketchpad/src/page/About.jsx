function About() {
  return (
    <div className="page about-page">
      <h2 className="page__title">About SketchPad</h2>
      <p>
        SketchPad is a browser-based drawing application built with React. Create freehand
        sketches, adjust brush settings, and export your artwork — all in the browser.
      </p>

      <h3 className="page__subtitle">Features</h3>
      <ul className="page__list">
        <li>Draw on a canvas with brush and eraser tools</li>
        <li>Adjustable brush size and color picker</li>
        <li>Undo and redo stroke history</li>
        <li>Clear canvas</li>
        <li>Auto-save to Local Storage</li>
        <li>Download drawings as PNG</li>
      </ul>

      <h3 className="page__subtitle">Technologies</h3>
      <ul className="page__list">
        <li>React & React Router</li>
        <li>Context API for state management</li>
        <li>HTML5 Canvas</li>
        <li>CSS</li>
        <li>Local Storage</li>
      </ul>
    </div>
  )
}

export default About
