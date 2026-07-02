import { useState } from 'react'
import SeatLayout from '../components/SeatLayout'
import BookingSummary from '../components/BookingSummary'
import '../styles/seats.css'

function SeatSelection({ bus, selectedSeats, onConfirmSeats }) {
  const [seats, setSeats] = useState(selectedSeats)

  if (!bus) {
    return (
      <div className="page-empty-state">
        <h2>Select a bus to choose seats.</h2>
        <p>Return to search results and pick a route to continue booking.</p>
      </div>
    )
  }

  const handleToggleSeat = (seatId) => {
    setSeats((prev) => (prev.includes(seatId) ? prev.filter((id) => id !== seatId) : [...prev, seatId]))
  }

  const handleProceed = () => onConfirmSeats(seats)

  return (
    <div className="page-seats">
      <section className="seats-layout-panel">
        <div className="seats-header">
          <p className="section-eyebrow">Seat Selection</p>
          <h2>{bus.operator} • {bus.busType}</h2>
          <p>{bus.from} to {bus.to} on {bus.date}</p>
        </div>
        <SeatLayout selectedSeats={seats} onToggleSeat={handleToggleSeat} />
        <button type="button" className="primary-button" onClick={handleProceed}>
          Confirm Seats
        </button>
      </section>
      <BookingSummary bus={bus} seats={seats} passengerInfo={{ name: '', age: '', gender: '', phone: '', email: '' }} />
    </div>
  )
}

export default SeatSelection
