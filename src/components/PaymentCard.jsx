import '../styles/paymentcard.css'

function PaymentCard({ selectedSeats, bus, paymentMethod, onChange, onConfirmPayment }) {
  const fare = bus?.price || 0
  const total = fare * selectedSeats.length

  return (
    <div className="payment-card">
      <h3>Confirm Payment</h3>
      <div className="payment-item">
        <span>Selected Seats</span>
        <strong>{selectedSeats.length} seats</strong>
      </div>
      <div className="payment-item">
        <span>Fare per seat</span>
        <strong>₹{fare}</strong>
      </div>
      <div className="payment-item payment-total">
        <span>Total Amount</span>
        <strong>₹{total}</strong>
      </div>
      <div className="payment-methods">
        <label className={paymentMethod === 'card' ? 'payment-option active' : 'payment-option'}>
          <input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={(e) => onChange(e.target.value)} />
          Card Payment
        </label>
        <label className={paymentMethod === 'upi' ? 'payment-option active' : 'payment-option'}>
          <input type="radio" name="payment" value="upi" checked={paymentMethod === 'upi'} onChange={(e) => onChange(e.target.value)} />
          UPI / Wallet
        </label>
      </div>
      <button type="button" className="confirm-button" onClick={onConfirmPayment}>
        Pay ₹{total}
      </button>
    </div>
  )
}

export default PaymentCard
