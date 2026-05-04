import { useState } from 'react'
import './App.css'
import Serchbar from './components/serchbar/Serchbar.jsx'
import Forcast from './components/forcast/Forcast.jsx'
import CurentWether from './components/curentWether/CurentWether.jsx'

function App() {
  const company = 'wix'
  const [temperatureUnit, setTemperatureUnit] = useState('C')
  const [weatherData, setWeatherData] = useState({
    current: {
      city: 'Tel Aviv',
      temperature: 26,
    },
    forecast: [
      { day: 'Sunday', temperature: 25 },
      { day: 'Monday', temperature: 25 },
      { day: 'Tuesday', temperature: 24 },
      { day: 'Wednesday', temperature: 23 },
      { day: 'Thursday', temperature: 26 },
      { day: 'Friday', temperature: 28 },
      { day: 'Saturday', temperature: 29 },
    ],
  })

  const handleCitySearch = (city) => {
    // Placeholder update flow until remote weather API is connected.
    setWeatherData((prevData) => ({
      ...prevData,
      current: {
        ...prevData.current,
        city,
      },
    }))
  }

  const toggleTemperatureUnit = () => {
    setTemperatureUnit((prevUnit) => (prevUnit === 'C' ? 'F' : 'C'))
  }

  return (
    <main id="center">
      <h1>Weather App by {company}</h1>
      <Serchbar onSearch={handleCitySearch} />
      <CurentWether
        currentWeather={weatherData.current}
        unit={temperatureUnit}
        onToggleUnit={toggleTemperatureUnit}
      />
      <Forcast forecast={weatherData.forecast} unit={temperatureUnit} />
    </main>
  )
}

export default App