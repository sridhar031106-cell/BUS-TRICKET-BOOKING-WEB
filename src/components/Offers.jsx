import '../styles/offers.css'

function Offers() {
  return (
    <section id="offers" className="section-top offers-section">
      <div className="section-head">
        <h2>Special Offers & Discounts</h2>
      </div>
      <div className="offer-grid">
        <div className="offer-card blue">
          <h5>First Booking Offer</h5>
          <p>Get 30% off on your first bus booking with code FIRST30</p>
        </div>
        <div className="offer-card green">
          <h5>Group Booking Discount</h5>
          <p>Book 10+ seats and save up to 25% on fares</p>
        </div>
        <div className="offer-card yellow">
          <h5>Mobile App Exclusive</h5>
          <p>Download our app and get ₹100 instant credit</p>
        </div>
        <div className="offer-card red">
          <h5>Weekend Special</h5>
          <p>20% cashback on weekend bus bookings</p>
        </div>
      </div>
    </section>
  )
}

export default Offers
