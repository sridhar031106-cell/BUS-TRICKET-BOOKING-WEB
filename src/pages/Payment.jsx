import PaymentCard from '../components/PaymentCard'
import BookingSummary from '../components/BookingSummary'
import '../styles/payment.css'

function Payment({ bus, selectedSeats, passengerInfo, paymentMethod, onUpdatePaymentMethod, onConfirmPayment }) {
  if (!bus) {
    return (
      <div className="page-empty-state">
        <h2>Start by selecting a bus and seats.</h2>
        <p>Choose a seat and provide passenger details to continue to payment.</p>
      </div>
    )
  }

  return (
    <div className="page-payment">
      <section className="payment-panel">
        <div className="payment-header">
          <p className="section-eyebrow">Payment</p>
          <h2>Secure checkout</h2>
          <p>Complete the booking using a virtual payment method.</p>
        </div>
        <PaymentCard
          bus={bus}
          selectedSeats={selectedSeats}
          paymentMethod={paymentMethod}
          onChange={onUpdatePaymentMethod}
          onConfirmPayment={onConfirmPayment}
        />
      </section>
      <BookingSummary bus={bus} seats={selectedSeats} passengerInfo={passengerInfo} />
    </div>
  )
}

export default Payment
