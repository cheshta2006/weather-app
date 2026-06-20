const form = document.getElementById("weatherForm");
const citySelect = document.getElementById("city");
const weatherResult = document.getElementById("weatherResult");
const toggleBtn = document.getElementById("toggleBtn");

const apiKey = "1e4b39ef1f10eaeba8eccf2de1d6f366";

let tempCelsius = null;
let humidity = null;
let windSpeed = null;
let currentCity = "";
let currentWeather = "";
let isCelsius = true;

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const city = citySelect.value;

    if (!city) {
        weatherResult.innerHTML = "<p>Please select a city.</p>";
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod != 200) {
            weatherResult.innerHTML = `<p>${data.message}</p>`;
            return;
        }

        // Store data
        tempCelsius = data.main.temp;
        humidity = data.main.humidity;
        windSpeed = data.wind.speed;
        currentCity = data.name;
        currentWeather = data.weather[0].description;

        isCelsius = true;

        // Display weather
        displayWeather();

        // Show toggle button
        toggleBtn.style.display = "block";
        toggleBtn.textContent = "Show °F";

    } catch (error) {
        weatherResult.innerHTML =
            "<p>Error fetching weather data. Please try again.</p>";
        console.error(error);
    }
});

// Function to display weather
function displayWeather() {

    let temperature;

    if (isCelsius) {
        temperature = `${tempCelsius.toFixed(1)} °C`;
    } else {
        const tempFahrenheit = (tempCelsius * 9 / 5) + 32;
        temperature = `${tempFahrenheit.toFixed(1)} °F`;
    }

    weatherResult.innerHTML = `
        <h3>${currentCity}</h3>
        <p>🌡 Temperature: ${temperature}</p>
        <p>☁ Weather: ${currentWeather}</p>
        <p>💧 Humidity: ${humidity}%</p>
        <p>🌬 Wind Speed: ${windSpeed} m/s</p>
    `;
}

// Toggle Celsius/Fahrenheit
toggleBtn.addEventListener("click", () => {

    isCelsius = !isCelsius;

    if (isCelsius) {
        toggleBtn.textContent = "Show °F";
    } else {
        toggleBtn.textContent = "Show °C";
    }

    displayWeather();
});