import React from 'react';

const WeatherBtn = ({ cities, handleCityChange, selectedCity }) => {
  return (
    <div className='weather-app-footer'>
      <button
        className={`weather-btn ${selectedCity === null ? 'active' : ''}`}
        onClick={() => handleCityChange('current')}
      >
        현재 위치
      </button>
      {cities.map((city, index) => (
        <button
          key={index}
          className={`weather-btn ${selectedCity === city ? 'active' : ''}`}
          onClick={() => handleCityChange(city)}
        >
          {city}
        </button>
      ))}
    </div>
  );
};

export default WeatherBtn;
