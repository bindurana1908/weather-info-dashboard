
import { useState,useEffect } from "react";
import './CitySearch.css'

function CitySearch({ onCitySelect }) {
  const [search, setSearch] = useState("");
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
        if (search.length >= 2) {
            searchCity(search);
        }
    }, 500);

    return () => {
        clearTimeout(timer);
    };
}, [search]);

  const searchCity = async (value) => {
    setSearch(value);

    if (value.length < 2) {
      setCities([]);
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(value)}&count=10&language=en&format=json`
      );

      const data = await response.json();

      setCities(data.results || []);
    } catch (error) {
      console.error("Error fetching cities:", error);
      setCities([]);
    } finally {
      setLoading(false);
    }
  };
const [pendingCity, setPendingCity] = useState(null);

const selectCity = (city) => {
  setSearch(`${city.name}, ${city.country}`);
  setCities([]);
  setPendingCity(city); // Don't call onCitySelect here
};

const handleSearchClick = () => {
  const city = pendingCity || cities[0];
  if (city) {
    onCitySelect(city);
    setPendingCity(null);
  }
};

  
return (
  <div className="city-search-container">

    {/* Search bar */}
    <div className="search-bar">
      <span className="search-icon">⌕</span>

      <input
        type="text"
        placeholder="Search city..."
        value={search}
        onChange={(e) => searchCity(e.target.value)}
      />

      <button
  className="search-button"
  type="button"
  onClick={handleSearchClick}
 disabled={loading || (!pendingCity && cities.length === 0)}
><span>⌕</span> Search
      </button>
    </div>

    {/* Loading indicator */}
    {loading && (
      <p className="search-loading">Searching cities...</p>
    )}

    {/* City suggestions */}
    {cities.length > 0 && (
      <ul className="city-suggestions">
        {cities.map((city) => (
          <li
            key={city.id}
            onClick={() => selectCity(city)}
          >
            {city.name}, {city.admin1}, {city.country}
          </li>
        ))}
      </ul>
    )}

    {/* Popular cities */}
    <div className="popular-cities">
      {["Mumbai", "Bengaluru", "Delhi", "Chennai", "Chandigarh"].map(
        (city) => (
          <button
            key={city}
            type="button"
            className="city-chip"
            onClick={() => searchCity(city)}
          >
            {city}
          </button>
        )
      )}

    
    </div>

  </div>
);

}

export default CitySearch;
