import React from 'react'

export const WeatherCard = ({ data }    ) => {
  return (
   <>
    {data ? (
      <div className="weather-card">
        <h2>{data.name}</h2>        
        <p>Temperature: {(data.main.temp - 273.15).toFixed(2)} °C</p>
        <p>Weather: {data.weather[0].description}</p>
      </div>
    ) : (
      <p>No data available</p>
    )}
   </>
  )
}
