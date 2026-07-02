import HeroSection from '../components/HeroSection'
import SearchCard from '../components/SearchCard'
import DashboardPreview from '../components/DashboardPreview'
import PopularRoutes from '../components/PopularRoutes'
import Offers from '../components/Offers'
import Testimonials from '../components/Testimonials'
import '../styles/home.css'

function Home() {
  return (
    <div className="homepage-shell">
      <HeroSection />
      <section className="section-top search-section">
        <div className="container-grid">
          <SearchCard />
          <div className="hero-sidebar">
            <div className="hero-visual-card">
              <div className="hero-icon">🚍</div>
              <h3>Fast & Reliable Travel</h3>
            </div>
          </div>
        </div>
      </section>
      <DashboardPreview />
      <PopularRoutes />
      <Offers />
      <Testimonials />
    </div>
  )
}

export default Home
