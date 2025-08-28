import React, { useState } from "react";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const API_KEY = "7e87680718dcf9684dd72092f51ac5c0"; 

  const getWeather = async () => {
    if (!city) return;

    try {
      let res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      let data = await res.json();

      console.log(data); // debugging ke liye

      if (data.cod === "404") {
        setWeather(null);
        alert("City not found ❌");
        return;
      }

      setWeather(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  return (
    <div className="p-6 text-center">
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="border p-2 rounded"
      />

      <button
        onClick={getWeather}
        className="ml-2 p-2 bg-blue-500 text-white rounded"
      >
        Get Weather
      </button>

      {weather && (
        <div className="mt-6 bg-gray-100 p-4 rounded shadow">
          <h2>
            {weather?.name}, {weather?.sys?.country}
          </h2>
          <p>🌡 Temperature: {weather?.main?.temp} °C</p>
          <p>☁ Condition: {weather?.weather?.[0]?.description}</p>
          <p>💧 Humidity: {weather?.main?.humidity}%</p>
          <p>🌬 Wind Speed: {weather?.wind?.speed} m/s</p>
        </div>
      )}
    </div>
  );
}

export default Weather;
