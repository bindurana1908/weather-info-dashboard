
import React from "react";
import './WeatherInfo.css';

const WeatherInfo = ({ weather,unit,cityName }) => {

    if (!weather) {
        return <p>Please search for a city to see weather information.</p>;
    }

    const current = weather.current;
    const daily = weather.daily;

    const convertTemp = (temp) => {
    return unit === "F"
        ? (temp * 9 / 5) + 32
        : temp;
};
const getWeatherCondition = (code) => {
    if (code === 0) return "Clear Sky";
    if ([1, 2, 3].includes(code)) return "Cloudy";
    if ([45, 48].includes(code)) return "Foggy";
    if ([51, 53, 55, 56, 57].includes(code)) return "Drizzle";
    if ([61, 63, 65, 66, 67].includes(code)) return "Rainy";
    if ([71, 73, 75, 77].includes(code)) return "Snowy";
    if ([80, 81, 82].includes(code)) return "Rain Showers";
    if ([85, 86].includes(code)) return "Snow Showers";
    if ([95, 96, 99].includes(code)) return "Thunderstorm";

    return "Unknown";
};

return (
    <div className="weather-info">

        {/* Main Weather Card */}
        <div className="current-weather-card">

            <div className="weather-header">
                <div>
                    <p className="location">
                        <span>📍</span> {cityName}
                    </p>
                    <h2>Current Weather</h2>
                    <p className="weather-condition">Today <b><i>{getWeatherCondition(current.weather_code)}</i></b> </p>
                </div>

                <div className="weather-icon">☀️</div>
            </div>

            <div className="temperature">
               {convertTemp(current.temperature_2m).toFixed(1)}°{unit}
               
            </div>

            {/* Weather Details */}
            <div className="weather-details">

                <div className="weather-detail">
                    <span>💧</span>
                    <div>
                        <small>HUMIDITY</small>
                        <h3>{current.relative_humidity_2m}%</h3>
                    </div>
                </div>

                <div className="weather-detail">
                    <span>🌬️</span>
                    <div>
                        <small>WIND</small>
                        <h3>{current.wind_speed_10m} km/h</h3>
                    </div>
                </div>

                <div className="weather-detail">
                    <span>🌡️</span>
                    <div>
                        <small>FEELS LIKE</small>
                        <h3>{convertTemp(current.apparent_temperature).toFixed(1)}°{unit}</h3>
                    </div>
                </div>

            </div>
        </div>

        {/* Forecast Section */}
        <div className="forecast-section">

            <h3>5-Day Forecast</h3>

            <div className="forecast">

                {daily.time.map((date, index) => (

                    <div className="forecast-card" key={date}>

                        <h4>
                            {new Date(date).toLocaleDateString("en-US", {
                                weekday: "short"
                            })}
                        </h4>

                        <div className="forecast-icon">🌤️</div>

                        <p className="forecast-condition">
                            Weather forecast
                        </p>

                        <div className="forecast-temperature">
                            <strong>
                                {convertTemp(daily.temperature_2m_max[index]).toFixed(1)}°
                            </strong>

                            <span>
                                {convertTemp(daily.temperature_2m_min[index]).toFixed(1)}°
                            </span>
                        </div>

                    </div>

                ))}

            </div>
        </div>

    </div>
);

};

export default WeatherInfo;
