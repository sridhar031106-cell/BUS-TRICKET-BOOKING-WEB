import '../styles/confirmation.css'

function BookingConfirmation({ booking }) {
  if (!booking) {
    return (
      <div className="page-empty-state">
        <h2>No booking available.</h2>
        <p>Please start a new search to book your bus ticket.</p>
      </div>
    )
  }

  return (
    <div className="page-confirmation">
      <div className="confirmation-card">
        <div className="confirmation-badge">Booking Confirmed</div>
        <h2>Your seat is reserved</h2>
        <p>Booking ID: <strong>{booking.bookingId}</strong></p>
        <div className="confirmation-grid">
          <div>
            <span>Route</span>
            <strong>{booking.bus.from} → {booking.bus.to}</strong>
          </div>
          <div>
            <span>Travel Date</span>
            <strong>{booking.travelDate}</strong>
          </div>
          <div>
            <span>Seats</span>
            <strong>{booking.seats.join(', ')}</strong>
          </div>
          <div>
            <span>Passenger</span>
            <strong>{booking.passenger.name}</strong>
          </div>
          <div>
            <span>Amount</span>
            <strong>₹{booking.totalFare}</strong>
          </div>
          <div>
            <span>Payment</span>
            <strong>{booking.paymentMethod === 'card' ? 'Card Payment' : 'UPI / Wallet'}</strong>
          </div>
        </div>
        <p className="confirmation-note">A confirmation message has been sent to {booking.passenger.email}. Enjoy your ride!</p>
      </div>
    </div>
  )
}

export default BookingConfirmation
