import React, { useState, useEffect } from "react";

function Weather({ city }) {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        setError(null);
        const apiKey = "f23cbcdf0f56efc62e9e540f95d35e0d";
        const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
        const response = await fetch(URL);
        if (!response.ok) {
          throw new Error("Weather Data not found");
        }
        const data = await response.json();
        setWeatherData(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchWeather();
  }, [city, URL]);
  const iconCode = weatherData?.weather[0]?.icon;
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  if (loading) return <div>Loading weather...</div>;
  if (error) return <div>Error: {error}</div>;
  return (
    <>
      <div className="flex flex-col items-center justify-center">
        <div className="">
          <img src={iconUrl} alt="" />
          <div className="text-3xl font-bold text-orange-600">
            {weatherData.main.temp}°C
          </div>
        </div>
      </div>
    </>
  )
}

export default Weather;
