import '../styles/seat.css'

function Seat({ seat, onToggle, isSelected }) {
  const className = `seat-item ${seat.available ? 'available' : 'unavailable'} ${isSelected ? 'selected' : ''}`

  return (
    <button type="button" className={className} onClick={() => seat.available && onToggle(seat.id)}>
      {seat.label}
    </button>
  )
}

export default Seat
