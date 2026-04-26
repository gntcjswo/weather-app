import React from 'react';

const toFahrenheit = (celsius) => (celsius * 1.8 + 32).toFixed(1);

const formatTemp = (celsius, unit) =>
  unit === 'celsius' ? `${celsius?.toFixed(1)}°C` : `${toFahrenheit(celsius)}°F`;

const WeatherBox = ({ weather, unit, onToggleUnit }) => {
  const iconUrl = `https://openweathermap.org/img/wn/${weather?.weather[0].icon}@4x.png`;

  const details = [
    {
      label: '체감 온도',
      value: formatTemp(weather?.main.feels_like, unit),
    },
    {
      label: '습도',
      value: `${weather?.main.humidity}%`,
    },
    {
      label: '풍속',
      value: `${weather?.wind.speed} m/s`,
    },
    {
      label: '최저 / 최고',
      value: `${formatTemp(weather?.main.temp_min, unit)} / ${formatTemp(weather?.main.temp_max, unit)}`,
    },
  ];

  return (
    <div className='weather-box'>
      <div className='weather-box-header'>
        <h2 className='city-name'>
          {weather?.name}, {weather?.sys.country}
        </h2>
        <img
          src={iconUrl}
          alt={weather?.weather[0].description}
          className='weather-icon'
        />
        <div className='temperature-main'>
          <span className='temp-value'>{formatTemp(weather?.main.temp, unit)}</span>
          <button className='unit-toggle' onClick={onToggleUnit}>
            {unit === 'celsius' ? '°F로 보기' : '°C로 보기'}
          </button>
        </div>
        <p className='weather-description'>{weather?.weather[0].description}</p>
      </div>

      <div className='weather-details'>
        {details.map((item) => (
          <div key={item.label} className='detail-item'>
            <span className='detail-label'>{item.label}</span>
            <span className='detail-value'>{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherBox;
