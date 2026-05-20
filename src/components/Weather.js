import React, { useState } from 'react';
import axios from 'axios';
import './Weather.css';

function Weather() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // API key - Free API (no signup required)
  // Using free weather API - works without API key
  const fetchWeather = async () => {
    if (!city.trim()) {
      setError('Please enter a city name');
      return;
    }

    setLoading(true);
    setError('');
    setWeather(null);

    try {
      // Free API - no API key needed (demo purpose)
      // Alternative: Use OpenWeatherMap with your API key
      // Replace YOUR_API_KEY with actual key
const response = await axios.get(
  `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=290587f312b9b3ce22eb5eb1622c2e2b&units=metric`
);
      
      // ⚠️ REPLACE "YOUR_API_KEY" with your actual OpenWeatherMap API key
      // Get free API key from: https://openweathermap.org/api
      
      setWeather(response.data);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError('City not found. Please check the city name.');
      } else {
        setError('Something went wrong. Please try again.');
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      fetchWeather();
    }
  };

  // Helper function to get weather icon
  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/w/${iconCode}.png`;
  };

  return (
    <div className="weather-container">
      <h1>🌤️ Weather App</h1>
      
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name (e.g., Lahore, Karachi, New York)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button onClick={fetchWeather} disabled={loading}>
          {loading ? 'Loading...' : 'Search'}
        </button>
      </div>

      {error && (
        <div className="error">
          ⚠️ {error}
        </div>
      )}

      {weather && (
        <div className="weather-card">
          <div className="weather-header">
            <h2>{weather.name}, {weather.sys.country}</h2>
            <img 
              src={getWeatherIcon(weather.weather[0].icon)} 
              alt={weather.weather[0].description}
            />
          </div>
          
          <div className="temperature">
            {Math.round(weather.main.temp)}°C
          </div>
          
          <div className="description">
            {weather.weather[0].description}
          </div>
          
          <div className="details">
            <div className="detail-item">
              <span className="detail-label">Feels Like</span>
              <span className="detail-value">{Math.round(weather.main.feels_like)}°C</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Humidity</span>
              <span className="detail-value">{weather.main.humidity}%</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Wind Speed</span>
              <span className="detail-value">{weather.wind.speed} m/s</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Pressure</span>
              <span className="detail-value">{weather.main.pressure} hPa</span>
            </div>
          </div>
        </div>
      )}

      <div className="footer-note">
        <small>Try: London, Tokyo, Dubai, Mumbai, Istanbul</small>
      </div>
    </div>
  );
}

export default Weather;