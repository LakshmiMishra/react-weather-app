import React from 'react'

export const SearchBar = ({ location, setLocation, handleSubmit }) => {
   
    function handleInputChange(event) {
        setLocation(event.target.value)         
    }
  return (
    <> <input type="text" placeholder='Enter city name' value={location} onChange={handleInputChange} />
        <br />
        <button onClick={handleSubmit}>Get Weather</button></>
  )
}   
