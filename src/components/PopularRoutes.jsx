import '../styles/popularroutes.css'

function PopularRoutes() {
  return (
    <section id="routes" className="section-top popular-routes-section">
      <div className="section-head">
        <h2>Popular Routes</h2>
      </div>
      <div className="route-grid">
        {[
          { route: 'Mumbai → Pune', badge: 'Popular', distance: '149 km', duration: '3-4 hours', price: '₹399' },
          { route: 'Bangalore → Hyderabad', badge: 'Popular', distance: '570 km', duration: '10-12 hours', price: '₹599' },
          { route: 'Delhi → Jaipur', badge: 'Popular', distance: '275 km', duration: '5-6 hours', price: '₹499' },
        ].map((item) => (
          <div key={item.route} className="route-card">
            <div className="route-header">
              <h5>{item.route}</h5>
              <span>{item.badge}</span>
            </div>
            <p>{item.distance} • {item.duration}</p>
            <p>From {item.price}</p>
            <button type="button" className="btn-outline">View Buses</button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default PopularRoutes
