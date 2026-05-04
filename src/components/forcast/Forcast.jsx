function Forcast({ forecast, unit }) {
  const formatTemperature = (valueInCelsius) => {
    if (unit === 'C') {
      return valueInCelsius
    }

    return Math.round((valueInCelsius * 9) / 5 + 32)
  }

  return (
    <section className="weather-card">
      <h2>Forecast</h2>
      <ul className="forecast-list">
        {forecast.map((item) => (
          <li key={item.day} className="forecast-item">
            <span>{item.day}</span>
            <span>
              {formatTemperature(item.temperature)} {unit}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Forcast
