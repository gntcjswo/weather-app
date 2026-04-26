import { useEffect, useState } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import WeatherBox from './component/WeatherBox';
import WeatherBtn from './component/WeatherBtn';
import SearchBar from './component/SearchBar';
import { Spinner } from 'react-bootstrap';

const cities = ['Seoul', 'Tokyo', 'New York', 'London', 'Paris'];
const API_KEY = import.meta.env.VITE_REACT_APP_WEATHER_API_KEY;

const getWeatherBg = (weatherMain) => {
  const bgMap = {
    Clear: 'bg-clear',
    Clouds: 'bg-clouds',
    Rain: 'bg-rain',
    Drizzle: 'bg-rain',
    Snow: 'bg-snow',
    Thunderstorm: 'bg-thunderstorm',
    Mist: 'bg-mist',
    Fog: 'bg-mist',
    Haze: 'bg-mist',
  };
  return bgMap[weatherMain] || 'bg-default';
};

function App() {
  const [weather, setWeather] = useState(null);
  const [apiErrorMsg, setApiErrorMsg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState(null);
  const [unit, setUnit] = useState('celsius');

  const getCurrentLocation = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        getWeatherByLocation(lat, lon);
      }, showErrorMsg);
    } else {
      setApiErrorMsg('이 브라우저에서는 위치 서비스가 지원되지 않습니다.');
      setLoading(false);
    }
  };

  const showErrorMsg = (error) => {
    setLoading(false);
    switch (error.code) {
      case error.PERMISSION_DENIED:
        setApiErrorMsg('위치 접근 권한이 거부되었습니다. 브라우저 설정에서 위치 권한을 허용해 주세요.');
        break;
      case error.POSITION_UNAVAILABLE:
        setApiErrorMsg('현재 위치 정보를 가져올 수 없습니다. 잠시 후 다시 시도해 주세요.');
        break;
      case error.TIMEOUT:
        setApiErrorMsg('위치 정보 요청이 시간 초과되었습니다. 다시 시도해 주세요.');
        break;
      default:
        setApiErrorMsg('알 수 없는 오류가 발생했습니다. 다시 시도해 주세요.');
    }
  };

  const getWeatherByLocation = async (lat, lon) => {
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
      setLoading(true);
      const response = await fetch(url);
      const data = await response.json();
      setWeather(data);
      setLoading(false);
    } catch {
      setApiErrorMsg('날씨 데이터를 불러오는 데 실패했습니다. 잠시 후 다시 시도해 주세요.');
      setLoading(false);
    }
  };

  const getWeatherByCity = async (cityName) => {
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`;
      setLoading(true);
      const response = await fetch(url);
      const data = await response.json();
      if (data.cod !== 200) {
        setApiErrorMsg(`"${cityName}" 도시를 찾을 수 없습니다. 올바른 도시명을 입력해 주세요.`);
        setLoading(false);
        return;
      }
      setWeather(data);
      setLoading(false);
    } catch {
      setApiErrorMsg('날씨 데이터를 불러오는 데 실패했습니다. 잠시 후 다시 시도해 주세요.');
      setLoading(false);
    }
  };

  const handleCityChange = (selectedCity) => {
    setApiErrorMsg(null);
    if (selectedCity === 'current') {
      setCity(null);
    } else {
      setCity(selectedCity);
    }
  };

  const handleSearch = (searchTerm) => {
    setApiErrorMsg(null);
    setCity(searchTerm);
  };

  const toggleUnit = () => {
    setUnit((prev) => (prev === 'celsius' ? 'fahrenheit' : 'celsius'));
  };

  useEffect(() => {
    if (!city) {
      getCurrentLocation();
    } else {
      getWeatherByCity(city);
    }
  }, [city]);

  const weatherBg = weather ? getWeatherBg(weather.weather?.[0]?.main) : 'bg-default';

  return (
    <div className={`weather-app ${weatherBg}`}>
      {loading ? (
        <div className='loading-spinner'>
          <Spinner animation='border' role='status' variant='light'>
            <span className='visually-hidden'>Loading...</span>
          </Spinner>
        </div>
      ) : apiErrorMsg ? (
        <div className='error-container'>
          <p className='api-error-msg'>{apiErrorMsg}</p>
          <button className='retry-btn' onClick={() => handleCityChange('current')}>
            현재 위치로 다시 시도
          </button>
        </div>
      ) : (
        <>
          <WeatherBox weather={weather} unit={unit} onToggleUnit={toggleUnit} />
          <SearchBar onSearch={handleSearch} />
          <WeatherBtn cities={cities} handleCityChange={handleCityChange} selectedCity={city} />
        </>
      )}
    </div>
  );
}

export default App;
