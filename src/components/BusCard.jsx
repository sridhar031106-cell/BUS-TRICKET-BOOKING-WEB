import '../styles/buscard.css'

function BusCard({ bus, onSelectBus }) {
  return (
    <article className="bus-card">
      <div className="bus-card-header">
        <div>
          <p className="bus-operator">{bus.operator}</p>
          <span className="bus-type">{bus.busType}</span>
        </div>
        <span className="bus-rating">{bus.rating} ★</span>
      </div>
      <div className="bus-card-body">
        <div className="bus-time-group">
          <div>
            <strong>{bus.departure}</strong>
            <p>Departure</p>
          </div>
          <div className="bus-duration">{bus.duration}</div>
          <div>
            <strong>{bus.arrival}</strong>
            <p>Arrival</p>
          </div>
        </div>
        <div className="bus-route">
          <span>{bus.from}</span>
          <span>→</span>
          <span>{bus.to}</span>
        </div>
        <div className="bus-details-row">
          <span>{bus.boarding}</span>
          <span>{bus.drop}</span>
          <span>{bus.availableSeats} seats left</span>
        </div>
      </div>
      <div className="bus-card-footer">
        <div>
          <p className="bus-price">₹{bus.price}</p>
          <div className="bus-tags">{bus.tags.map((tag) => (<span key={tag}>{tag}</span>))}</div>
        </div>
        <button type="button" className="bus-action" onClick={() => onSelectBus(bus)}>
          Select Seats
        </button>
      </div>
    </article>
  )
}

export default BusCard
