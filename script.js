const API_KEY = "f2dd0d5d9e7850e0a986f3f46974d886";

const form = document.getElementById("form");
const cityInput = document.getElementById("city");
const weatherInfo = document.getElementById("weatherInfo");
const logBox = document.getElementById("logBox");
const historyBox = document.getElementById("history");

let history = JSON.parse(localStorage.getItem("cities")) || [];
renderHistory();


function log(message) {
    logBox.textContent += message + "\n";
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const city = cityInput.value.trim().toLowerCase();

    logBox.textContent = ""; 

    if (!city) {
        weatherInfo.innerHTML = `<span style="color:red">Please enter a city</span>`;
        log("❌ Validation failed (Empty Input)");
        return;
    }

    log("🔹 Sync Start");
    log("🔹 Sending API request...");
    weatherInfo.innerHTML = "⏳ Loading...";
    try {
        const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
);
        
        log("🔹 Sync Start");
        log("🔹 Sending API request...");

        if (!response.ok) throw new Error("Invalid City");

        const data = await response.json();
        log("🔹 [ASYNC] Data received from API");

        displayWeather(data);
        saveHistory(city);

    } 
    catch (error) {
    weatherInfo.innerHTML = `<span style="color:red">⚠️ ${error.message}</span>`;
    log("❌ Error caught: " + error.message);
}
    log("🔹 Sync End");
});

function displayWeather(data) {
    const iconCode = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    weatherInfo.innerHTML = `
        <div style="text-align:center;">
            <img src="${iconUrl}" alt="weather icon" />
            <h2>${data.weather[0].main}</h2>
        </div>

        <div class="weather-row">
            <span>📍 City</span>
            <span>${data.name}, ${data.sys.country}</span>
        </div>

        <div class="weather-row">
            <span>🌡 Temperature</span>
            <span>${data.main.temp} °C</span>
        </div>

        <div class="weather-row">
            <span>💧 Humidity</span>
            <span>${data.main.humidity}%</span>
        </div>

        <div class="weather-row">
            <span>🌬 Wind</span>
            <span>${data.wind.speed} m/s</span>
        </div>

        <div class="weather-row">
            <span>⏱ Checked</span>
            <span>${new Date().toLocaleTimeString()}</span>
        </div>
    `;
}


function saveHistory(city) {
    if (!history.includes(city)) {
        history.unshift(city);
        history = history.slice(0, 5);
        localStorage.setItem("cities", JSON.stringify(history));
        renderHistory();
    }
}

function renderHistory() {
    historyBox.innerHTML = "";
    history.forEach(city => {
        const tag = document.createElement("span");
        tag.textContent = city;
        tag.onclick = () => {
            cityInput.value = city;
            form.dispatchEvent(new Event("submit"));
        };
        historyBox.appendChild(tag);
    });
}