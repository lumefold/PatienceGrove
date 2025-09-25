import { useState, useEffect } from 'react';

interface WeatherData {
  temperature: number;
  weathercode: number;
  precipitation: number;
  isRainy: boolean;
  location?: {
    latitude: number;
    longitude: number;
  };
}

interface UseWeatherReturn {
  weather: WeatherData | null;
  loading: boolean;
  error: string | null;
  refetchWeather: () => void;
}

export function useWeather(): UseWeatherReturn {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);

  const fetchWeather = async (lat: number, lon: number) => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=precipitation&forecast_days=1`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch weather data');
      }

      const data = await response.json();
      
      // Weather codes: 61, 63, 65 = rain, 80-82 = rain showers, 95-99 = thunderstorms
      const isRainy = [61, 63, 65, 80, 81, 82, 95, 96, 99].includes(data.current_weather.weathercode);
      
      // Also check hourly precipitation for more accurate rain detection
      const currentHour = new Date().getHours();
      const hourlyPrecipitation = data.hourly.precipitation[currentHour] || 0;
      const hasCurrentPrecipitation = hourlyPrecipitation > 0.1; // More than 0.1mm/hour

      const weatherData: WeatherData = {
        temperature: data.current_weather.temperature,
        weathercode: data.current_weather.weathercode,
        precipitation: hourlyPrecipitation,
        isRainy: isRainy || hasCurrentPrecipitation,
        location: { latitude: lat, longitude: lon }
      };

      setWeather(weatherData);
      
      // Cache weather data for 30 minutes to avoid excessive API calls
      localStorage.setItem('weather_data', JSON.stringify({
        data: weatherData,
        timestamp: Date.now()
      }));
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
      console.error('Weather fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ latitude, longitude });
        fetchWeather(latitude, longitude);
      },
      (error) => {
        let errorMessage = 'Unable to get your location';
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location access denied. Please enable location permission for weather features.';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information unavailable';
            break;
          case error.TIMEOUT:
            errorMessage = 'Location request timed out';
            break;
        }
        setError(errorMessage);
        setLoading(false);
      },
      {
        timeout: 10000,
        maximumAge: 300000, // 5 minutes
        enableHighAccuracy: false
      }
    );
  };

  const checkCachedWeather = () => {
    const cachedData = localStorage.getItem('weather_data');
    if (cachedData) {
      try {
        const parsed = JSON.parse(cachedData);
        const cacheAge = Date.now() - parsed.timestamp;
        
        // Use cached data if less than 30 minutes old
        if (cacheAge < 30 * 60 * 1000) {
          setWeather(parsed.data);
          setLoading(false);
          return true;
        }
      } catch (err) {
        console.error('Error parsing cached weather data:', err);
        localStorage.removeItem('weather_data');
      }
    }
    return false;
  };

  const refetchWeather = () => {
    if (location) {
      fetchWeather(location.latitude, location.longitude);
    } else {
      getLocation();
    }
  };

  useEffect(() => {
    // Check cache first, if no valid cache, get location and fetch weather
    if (!checkCachedWeather()) {
      getLocation();
    }
  }, []);

  return {
    weather,
    loading,
    error,
    refetchWeather
  };
}