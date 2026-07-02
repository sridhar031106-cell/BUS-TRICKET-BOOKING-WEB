import '../styles/passengerform.css'

function PassengerForm({ passengerInfo, onChange }) {
  const handleChange = (event) => {
    const { name, value } = event.target
    onChange({ ...passengerInfo, [name]: value })
  }

  return (
    <div className="passenger-form">
      <div className="form-field">
        <label htmlFor="name">Full Name</label>
        <input id="name" name="name" value={passengerInfo.name} onChange={handleChange} placeholder="Enter full name" />
      </div>
      <div className="form-field">
        <label htmlFor="age">Age</label>
        <input id="age" name="age" type="number" value={passengerInfo.age} onChange={handleChange} placeholder="Age" min="1" />
      </div>
      <div className="form-field">
        <label htmlFor="gender">Gender</label>
        <select id="gender" name="gender" value={passengerInfo.gender} onChange={handleChange}>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>
      </div>
      <div className="form-field">
        <label htmlFor="phone">Phone</label>
        <input id="phone" name="phone" type="tel" value={passengerInfo.phone} onChange={handleChange} placeholder="Mobile number" />
      </div>
      <div className="form-field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={passengerInfo.email} onChange={handleChange} placeholder="Email address" />
      </div>
    </div>
  )
}

export default PassengerForm
