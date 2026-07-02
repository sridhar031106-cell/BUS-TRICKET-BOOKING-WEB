import '../styles/hero.css'

function Hero() {
  return (
    <section className="hero-shell">
      <div className="hero-copy">
        <span className="eyebrow">Book Your Bus Journey</span>
        <h1>Fast, safe and comfortable bus tickets in minutes.</h1>
        <p>Search routes, choose seats, enter passenger details, and complete payment without leaving the browser.</p>
      </div>
      <div className="hero-visual">
        <div className="hero-card">
          <div className="hero-chip" />
          <div className="hero-bus-line" />
          <div className="hero-info">
            <strong>RedBus Express</strong>
            <span>Volvo AC • Bangalore → Hyderabad</span>
          </div>
          <div className="hero-footer">
            <div>
              <p>Departure</p>
              <strong>06:00</strong>
            </div>
            <div>
              <p>Arrival</p>
              <strong>13:15</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
