import '../styles/hero.css'

function HeroSection() {
  return (
    <section id="home" className="hero-section">
      <div className="container-grid hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">Book Bus Tickets in Seconds</span>
          <h1>Book Bus Tickets in Seconds</h1>
        </div>
        <div className="hero-visual-panel">
          <div className="hero-visual-card" />
        </div>
      </div>
    </section>
  )
}

export default HeroSection
