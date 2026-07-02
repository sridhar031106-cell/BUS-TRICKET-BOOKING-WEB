import { useState } from 'react'
import '../styles/searchform.css'

function SearchForm({ onSearch }) {
  const [values, setValues] = useState({ from: 'Bangalore', to: 'Hyderabad', date: '2026-07-12' })

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSearch(values)
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="search-field">
        <label htmlFor="from">From</label>
        <input id="from" name="from" value={values.from} onChange={handleChange} />
      </div>
      <div className="search-field">
        <label htmlFor="to">To</label>
        <input id="to" name="to" value={values.to} onChange={handleChange} />
      </div>
      <div className="search-field">
        <label htmlFor="date">Date</label>
        <input id="date" name="date" type="date" value={values.date} onChange={handleChange} />
      </div>
      <button type="submit" className="search-button">
        Search Buses
      </button>
    </form>
  )
}

export default SearchForm
