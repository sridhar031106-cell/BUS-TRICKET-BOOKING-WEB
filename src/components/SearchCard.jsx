import '../styles/searchcard.css'

function SearchCard() {
  return (
    <section className="search-card">
      <div className="search-row">
        <div className="field-group">
          <label>From</label>
          <input type="text" defaultValue="Mumbai" />
        </div>
        <div className="field-group">
          <label>To</label>
          <input type="text" defaultValue="Pune" />
        </div>
        <div className="field-group">
          <label>Trip</label>
          <select defaultValue="oneway">
            <option value="oneway">One Way</option>
            <option value="roundtrip">Round Trip</option>
          </select>
        </div>
      </div>
      <div className="search-row">
        <div className="field-group">
          <label>Depart</label>
          <input type="date" defaultValue="2026-06-10" />
        </div>
        <div className="field-group">
          <label>Return</label>
          <input type="date" />
        </div>
        <div className="field-group">
          <label>Passengers</label>
          <select defaultValue="1">
            <option value="1">1 Passenger</option>
            <option value="2">2 Passengers</option>
            <option value="3">3 Passengers</option>
            <option value="4">4+ Passengers</option>
          </select>
        </div>
      </div>
      <div className="search-row">
        <div className="field-group">
          <label>Bus Type</label>
          <select defaultValue="ac">
            <option value="ac">AC Seater</option>
            <option value="sleeper">AC Sleeper</option>
            <option value="nonac">Non-AC Seater</option>
          </select>
        </div>
        <div className="field-group">
          <label>Boarding Point</label>
          <input type="text" defaultValue="Central Bus Station" />
        </div>
        <button type="button" className="btn-primary">
          Search Buses
        </button>
      </div>
      <button type="button" className="btn-secondary">
        👩 Women Only Booking
      </button>
      <div className="quick-options-row">
        <div className="quick-routes">
          <button type="button">Mumbai → Pune</button>
          <button type="button">Bangalore → Hyderabad</button>
          <button type="button">Delhi → Jaipur</button>
          <button type="button">Chennai → Bangalore</button>
        </div>
        <div className="flexible-toggle">
          <input type="checkbox" id="flexibleDates" />
          <label htmlFor="flexibleDates">Flexible dates</label>
        </div>
      </div>
    </section>
  )
}

export default SearchCard
