import '../styles/bookingsummary.css'

function BookingSummary({ bus, seats, passengerInfo }) {
  if (!bus) {
    return null
  }

  const totalFare = bus.price * seats.length

  return (
    <aside className="summary-card">
      <h3>Booking Summary</h3>
      <div className="summary-line">
        <span>Route</span>
        <strong>{bus.from} → {bus.to}</strong>
      </div>
      <div className="summary-line">
        <span>Date</span>
        <strong>{bus.date}</strong>
      </div>
      <div className="summary-line">
        <span>Seats</span>
        <strong>{seats.join(', ') || 'None'}</strong>
      </div>
      <div className="summary-line">
        <span>Passenger</span>
        <strong>{passengerInfo.name || 'Guest'}</strong>
      </div>
      <div className="summary-total">
        <span>Total Fare</span>
        <strong>₹{totalFare}</strong>
      </div>
    </aside>
  )
}

export default BookingSummary
