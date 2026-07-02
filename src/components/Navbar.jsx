import '../styles/navbar.css'

function Navbar() {
  return (
    <header className="navbar-shell">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <div className="brand-icon">🚍</div>
          <div>
            <strong>BusGo</strong>
            <p>Ticket Booking</p>
          </div>
        </div>
        <nav className="navbar-menu">
          <a href="#home" className="nav-link">Home</a>
          <a href="#dashboard" className="nav-link">Dashboard</a>
          <a href="#routes" className="nav-link">Bus Tickets</a>
          <a href="#offers" className="nav-link">Offers</a>
          <a href="#contact" className="nav-link">Help</a>
          <button type="button" className="nav-button outline">Login</button>
          <button type="button" className="nav-button solid">Register</button>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
