import { useMemo } from 'react'
import Seat from './Seat'
import '../styles/seatlayout.css'

function SeatLayout({ selectedSeats, onToggleSeat }) {
  const seatRows = useMemo(() => {
    const rows = []
    let seatNumber = 1

    for (let row = 0; row < 8; row += 1) {
      const leftSide = [
        { id: `A${seatNumber}`, label: `A${seatNumber++}`, available: true },
        { id: `A${seatNumber}`, label: `A${seatNumber++}`, available: true },
      ]
      const rightSide = [
        { id: `B${seatNumber}`, label: `B${seatNumber++}`, available: row !== 3 },
        { id: `B${seatNumber}`, label: `B${seatNumber++}`, available: true },
      ]
      rows.push({ left: leftSide, right: rightSide })
    }

    return rows
  }, [])

  return (
    <div className="seat-layout">
      <div className="seat-layout-grid">
        {seatRows.map((row, index) => (
          <div className="seat-row" key={index}>
            <div className="seat-group left">
              {row.left.map((seat) => (
                <Seat key={seat.id} seat={seat} onToggle={onToggleSeat} isSelected={selectedSeats.includes(seat.id)} />
              ))}
            </div>
            <div className="seat-aisle" />
            <div className="seat-group right">
              {row.right.map((seat) => (
                <Seat key={seat.id} seat={seat} onToggle={onToggleSeat} isSelected={selectedSeats.includes(seat.id)} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="seat-legend">
        <span><span className="legend-dot selected" /> Selected</span>
        <span><span className="legend-dot available" /> Available</span>
        <span><span className="legend-dot unavailable" /> Unavailable</span>
      </div>
    </div>
  )
}

export default SeatLayout
