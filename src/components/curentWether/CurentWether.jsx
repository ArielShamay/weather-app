function CurentWether({ currentWeather, unit, onToggleUnit }) {
  const { city, temperature } = currentWeather
  const displayedTemperature =
    unit === 'C' ? temperature : Math.round((temperature * 9) / 5 + 32)

  return (
    <section className="weather-card">
      <div className="weather-card-header">
        <h2>Current Weather</h2>
        <button className="unit-toggle" type="button" onClick={onToggleUnit}>
          {unit}
        </button>
      </div>
      <p>City: {city}</p>
      <p>
        Temperature: {displayedTemperature} {unit}
      </p>
    </section>
  )
}

export default CurentWether
