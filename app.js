const BASE_URL = 'https://api.weatherapi.com/v1/';
const API_KEY = '316cc1e9f1ca421f97d180551250607';
const city = "kolkata";
const searchBox = document.querySelector(".search-box");
const cityName = document.querySelector(".weather-card h2");
const tempDisplay = document.querySelector(".weather-card h3");
const conditionDisplay = document.querySelector(".status");
const weatherIcon = document.getElementById("weather-icon");
const humidityDisplay = document.querySelectorAll(".info p")[0];
const windDisplay = document.querySelectorAll(".info p")[1];

searchBox.addEventListener("keypress", (evt) =>{
    if(evt.key === "Enter"){
        const city = searchBox.value;
        if (city !== ""){
            getWeather(city);
            
        }
    }
});
async function getWeather(city) {

 const url = `${BASE_URL}current.json?key=${API_KEY}&q=${city}`;

      try{
        const response = await fetch(url);
        const data = await response.json();

        cityName.innerText = data.location.name;
        tempDisplay.innerText = `${data.current.temp_c}°C`;
        conditionDisplay.innerHTML = `<i id="weather-icon" class="wi"></i>${data.current.condition.text}`;

       const iconCode = data.current.condition.code;
       const isDay = data.current.is_day === 1;

        setWeatherIcon( isDay);

        humidityDisplay.innerHTML = `<i class="wi wi-humidity"></i> Humidity: ${data.current.humidity}%`;
        windDisplay.innerHTML = `<i class="wi wi-windy"></i> Wind: ${data.current.wind_kph} km/h`;

        } catch (error) {
         alert("City not found! Please try another one.");
         console.error(error);
          }
 }
     const setWeatherIcon = ( isDay) => {
  let iconClass = "wi-day-sunny";
  if (!isDay){ iconClass = "wi-night-clear"};
  weatherIcon.className = `wi ${iconClass}`;
};

weatherIcon.className = "";
cityName.innerText = "Search a city";
tempDisplay.innerText = "--°C";
conditionDisplay.innerHTML = "---";
humidityDisplay.innerHTML = `<i class="wi wi-humidity"></i> Humidity: --%`;
windDisplay.innerHTML = `<i class="wi wi-windy"></i> Wind: -- km/h`;
        







