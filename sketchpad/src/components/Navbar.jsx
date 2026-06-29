import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <header className="navbar">
      <h1 className="navbar__title">SketchPad</h1>
      <nav className="navbar__nav">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Home
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          About
        </NavLink>
        <NavLink to="/settings" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Settings
        </NavLink>
      </nav>
    </header>
  )
}

export default Navbar
