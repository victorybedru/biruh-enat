import { NavLink } from 'react-router-dom'
import '../styles/Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="brand">
        Biruh-Enat
      </NavLink>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/learn">Learn</NavLink>
        <NavLink to="/ask">Ask</NavLink>
        <NavLink to="/checkin">Check-in</NavLink>
        <NavLink to="/community">Community</NavLink>
        <NavLink to="/help">Help</NavLink>
      </div>
    </nav>
  )
}

export default Navbar