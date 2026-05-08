const apiKey = "64c5980ce6c72115062c58af49404efe";

// 🌙 Dark Mode
function toggleTheme() {
  document.body.classList.toggle("dark");
}

// 🌍 Auto location
window.onload = getLocationWeather;

function getLocationWeather() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(async (position) => {
      fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
    });
  }
}

// 🔁 Fetch by city
async function getWeather() {
  const city = document.getElementById("city").value;
  fetchWeatherByCity(city);
}

// 🔁 Common function (city)
async function fetchWeatherByCity(city) {
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
  fetchData(url);
}

// 🔁 Common function (coords)
async function fetchWeatherByCoords(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
  fetchData(url);
}

// 🔁 Main handler
async function fetchData(url) {
  const loadingEl = document.getElementById("loading");
  const errorEl = document.getElementById("error");

  loadingEl.innerText = "Loading...";
  errorEl.innerText = "";

  try {
    const response = await fetch(url);
    const data = await response.json();

    loadingEl.innerText = "";

    if (data.cod == "404") {
      errorEl.innerText = "City not found!";
      return;
    }

    const current = data.list[0];

    document.getElementById("location").innerText = data.city.name;
    document.getElementById("temp").innerText = current.main.temp + "°C";

    const icon = current.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    document.getElementById("condition").innerHTML =
      current.weather[0].main + `<br><img src="${iconUrl}">`;

    // 🎥 Background change
    const weather = current.weather[0].main.toLowerCase();
    if (weather.includes("cloud")) document.body.style.background = "#bdc3c7";
    else if (weather.includes("rain")) document.body.style.background = "#5f9ea0";
    else if (weather.includes("clear")) document.body.style.background = "#fbc531";

    // 📅 Forecast
    const forecastDiv = document.getElementById("forecast");
    forecastDiv.innerHTML = "";

    for (let i = 0; i < data.list.length; i += 8) {
      const day = data.list[i];
      forecastDiv.innerHTML += `
        <p>${new Date(day.dt_txt).toDateString()} - ${day.main.temp}°C</p>
      `;
    }

  } catch (error) {
    loadingEl.innerText = "";
    errorEl.innerText = "Something went wrong!";
  }
}

// ⌨️ Enter key
document.getElementById("city").addEventListener("keypress", function(e) {
  if (e.key === "Enter") getWeather();
});