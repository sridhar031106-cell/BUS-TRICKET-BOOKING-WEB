import BookingSummary from '../components/BookingSummary'
import PassengerForm from '../components/PassengerForm'
import '../styles/passengerdetails.css'

function PassengerDetails({ bus, selectedSeats, passengerInfo, onConfirmPassenger, onUpdatePassenger }) {
  const handleSubmit = () => onConfirmPassenger(passengerInfo)

  if (!bus) {
    return (
      <div className="page-empty-state">
        <h2>No bus selected yet.</h2>
        <p>Please choose a bus from the search results before adding passenger details.</p>
      </div>
    )
  }

  return (
    <div className="page-passenger">
      <section className="passenger-panel">
        <div className="passenger-header">
          <p className="section-eyebrow">Passenger Details</p>
          <h2>Enter traveler information</h2>
          <p>Double-check the passenger name and contact details before payment.</p>
        </div>
        <PassengerForm passengerInfo={passengerInfo} onChange={onUpdatePassenger} />
        <button type="button" className="primary-button" onClick={handleSubmit}>
          Continue to Payment
        </button>
      </section>
      <BookingSummary bus={bus} seats={selectedSeats} passengerInfo={passengerInfo} />
    </div>
  )
}

export default PassengerDetails
