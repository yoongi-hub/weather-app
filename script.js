async function getWeather() {
  const city = document.getElementById("city").value;

  const apiKey = "64c5980ce6c72115062c58af49404efe";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  const loadingEl = document.getElementById("loading");
  const errorEl = document.getElementById("error");

  // clear old messages
  errorEl.innerText = "";
  loadingEl.innerHTML = "⏳ Loading...";

  try {
    const response = await fetch(url);
    const data = await response.json();

    // stop loading
    loadingEl.innerText = "";

    // error handling
    if (data.cod == 404) {
      errorEl.innerText = "City not found!";
      return;
    }

    document.getElementById("location").innerText = data.name;
    document.getElementById("temp").innerText = data.main.temp + "°C";

    const icon = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    document.getElementById("condition").innerHTML =
      data.weather[0].main + `<br><img src="${iconUrl}">`;

  } catch (error) {
    loadingEl.innerText = "";
    errorEl.innerText = "Something went wrong!";
  }
}