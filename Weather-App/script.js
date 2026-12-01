
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");
const message = document.getElementById("message");

// Weather condition based on weather code
function getWeatherInfo(code) {

    if (code === 0) {
        return ["Clear Sky", "☀️"];
    }
    else if (code === 1 || code === 2) {
        return ["Partly Cloudy", "🌤️"];
    }
    else if (code === 3) {
        return ["Cloudy", "☁️"];
    }
    else if ([45, 48].includes(code)) {
        return ["Foggy", "🌫️"];
    }
    else if ([51, 53, 55, 56, 57].includes(code)) {
        return ["Drizzle", "🌦️"];
    }
    else if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
        return ["Rainy", "🌧️"];
    }
    else if ([71, 73, 75, 77, 85, 86].includes(code)) {
        return ["Snowy", "❄️"];
    }
    else if ([95, 96, 99].includes(code)) {
        return ["Thunderstorm", "⛈️"];
    }

    return ["Unknown Weather", "🌡️"];
}

// Fetch weather data
async function getWeather() {

    const city = cityInput.value.trim();

    if (city === "") {
        message.innerText = "Please enter a city name!";
        return;
    }

    try {

        message.innerText = "Loading weather data...";

        searchBtn.disabled = true;

        // Step 1: Get city coordinates
        const geoURL =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Unable to find city.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found!");
        }

        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;

        // Step 2: Fetch current weather
        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Unable to fetch weather data.");
        }

        const weatherData = await weatherResponse.json();

        const current = weatherData.current;

        // Step 3: Get weather information
        const weatherInfo = getWeatherInfo(current.weather_code);

        // Step 4: Display data
        cityName.innerText =
            `${location.name}, ${location.country}`;

        temperature.innerText =
            `${current.temperature_2m}°C`;

        description.innerText = weatherInfo[0];

        weatherIcon.innerText = weatherInfo[1];

        humidity.innerText =
            `${current.relative_humidity_2m}%`;

        wind.innerText =
            `${current.wind_speed_10m} km/h`;

        message.innerText = "";

    }
    catch (error) {

        message.innerText = error.message;

    }
    finally {
        searchBtn.disabled = false;
    }
}

// Search button click
searchBtn.addEventListener("click", getWeather);

// Search using Enter key
cityInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        getWeather();
    }

});
