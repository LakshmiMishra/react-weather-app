
import './App.css'
import { useState } from 'react'
import { SearchBar } from './components/searchBar'
import { WeatherCard } from './components/weatherCard'

function App() {
const [data,setDate]=useState(null)
const [location,setLocation]=useState('')
 const url=`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=a8993059c97e6cll26252d14fj0e8elka16cd`

   const handleSubmit=()=>{
    fetch(url)
    .then(res=>res.json())
    .then(result=>{
      setDate(result)
      console.log(result)
    })
   }
  return (
    <div className="App">

        <h1>React Weather App</h1>
       <SearchBar location={location} setLocation={setLocation} handleSubmit={handleSubmit} />
       <WeatherCard data={data} />
    </div>
  )
}

export default App
