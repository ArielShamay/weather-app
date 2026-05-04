import { useState } from 'react'

function Serchbar({ onSearch }) {
  const [cityInput, setCityInput] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const normalizedCity = cityInput.trim()

    if (!normalizedCity) {
      return
    }

    onSearch(normalizedCity)
  }

  return (
    <section className="weather-card">
      <label className="weather-label" htmlFor="city-search">
        Search city
      </label>
      <form className="search-row" onSubmit={handleSubmit}>
        <input
          id="city-search"
          className="weather-input"
          type="text"
          placeholder="Type a city name..."
          value={cityInput}
          onChange={(event) => setCityInput(event.target.value)}
        />
        <button className="weather-button" type="submit">
          Search
        </button>
      </form>
    </section>
  )
}

export default Serchbar
