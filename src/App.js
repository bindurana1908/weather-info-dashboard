
import { useState,useEffect,useCallback } from "react";
import CitySearch from "./components/CitySearch";
import WeatherInfo from "./components/WeatherInfo";
import './App.css';

function App() {
  const [selectedCity, setSelectedCity] = useState(null);
  const [weather, setWeather] = useState(null);
   const[loading,setLoading] = useState(true)
 const[error,setError] = useState(null)
 const [unit, setUnit] = useState("C");

// set Default City 
useEffect(() => {
    setSelectedCity({
        name: "Bengaluru",
        latitude: 12.9716,
        longitude: 77.5946
    });
}, []);

const fetchWeather = useCallback(async (controller) => {
        try {
            if (!selectedCity) return;

                      const params = new URLSearchParams({
            latitude: String(selectedCity.latitude),
            longitude: String(selectedCity.longitude),
            current:
              "weather_code,temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m",
            daily: "temperature_2m_max,temperature_2m_min",
            forecast_days: "5",
            timezone: "auto",
          });

            const response = await fetch(
                `https://api.open-meteo.com/v1/forecast?${params}`,
                { signal: controller.signal }
            );

            if (!response.ok) {
                throw new Error(`HTTP error: ${response.status}`);
            }

            const weatherData = await response.json();
            setWeather(weatherData);
            console.log(`${selectedCity.name} weather fetched at ${new Date().toLocaleTimeString()}`);

        } catch (err) {
            if (err.name === "AbortError") return;

            setError(err.message);
        }
        finally
        {
           setLoading(false)
        }
    }, [selectedCity]);

// Refresh weather after 1 minute
useEffect(() => {
  if (!selectedCity) return;

  const controller = new AbortController();
  const refreshWeather = () => fetchWeather(controller);

  refreshWeather();
  const intervalId = setInterval(refreshWeather, 60000);


  return () => {
    clearInterval(intervalId);
    controller.abort();
  };
}, [selectedCity, fetchWeather]);


  return (

        <div className="app-container">

            {/* Header */}
            <header className="app-header">

                <div className="brand">

                    <div className="weather-logo">
                        W
                    </div>

                    <div>
                        <h1>Weather Info</h1>
                        <small>React App</small>
                    </div>

                </div>

                {/* Temperature Toggle */}
                <div className="temperature-toggle">

                    <button
                        className={unit === "C" ? "active" : ""}
                        onClick={() => setUnit("C")}
                    >
                        °C
                    </button>

                    <button
                        className={unit === "F" ? "active" : ""}
                        onClick={() => setUnit("F")}
                    >
                        °F
                    </button>

                </div>

            </header>

            {/* City Search */}
            <CitySearch
                onCitySelect={setSelectedCity}
            />

            {/* Loading */}
            {loading && (
                <p className="status-message">
                    Loading weather information...
                </p>
            )}

            {/* Error */}
            {error && (
                <p className="error-message">
                    {error}
                </p>
            )}

            {/* Weather Information */}
            {!loading && weather && (
                <WeatherInfo
                    weather={weather}
                    unit={unit}
                    cityName={selectedCity.name}
                />
            )}           

        </div>
    );
}

export default App;
