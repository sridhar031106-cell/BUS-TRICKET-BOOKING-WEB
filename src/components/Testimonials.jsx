import '../styles/testimonials.css'

function Testimonials() {
  return (
    <section className="section-top testimonials-section">
      <div className="section-head">
        <h2>What Our Customers Say</h2>
      </div>
      <div className="testimonial-grid">
        {[
          { name: 'Rahul K.', city: 'Mumbai', initial: 'R', review: 'Best bus booking experience! Easy to use interface and great customer support.' },
          { name: 'Priya S.', city: 'Bangalore', initial: 'P', review: 'Great selection of buses and very affordable prices. Will definitely book again!' },
          { name: 'Amit P.', city: 'Delhi', initial: 'A', review: 'Safe and secure bookings with instant confirmation. Highly recommended!' },
        ].map((item) => (
          <div key={item.name} className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p>{item.review}</p>
            <div className="testimonial-author">
              <div className="avatar">{item.initial}</div>
              <div>
                <strong>{item.name}</strong>
                <p>{item.city}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Testimonials
