async function getWeather() {
  const city = document.getElementById("city").value;

  const apiKey = "64c5980ce6c72115062c58af49404efe";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    // ✅ Error handling
    if (data.cod == 404) {
      alert("City not found!");
      return;
    }

    // ✅ Show data
    document.getElementById("location").innerText = data.name;
    document.getElementById("temp").innerText = data.main.temp + "°C";

    // ✅ Weather icon
    const icon = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    document.getElementById("condition").innerHTML =
      data.weather[0].main + `<br><img src="${iconUrl}">`;

  } catch (error) {
    alert("Something went wrong!");
  }
}

// ✅ ENTER KEY SUPPORT (add OUTSIDE function)
document.getElementById("city").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    getWeather();
  }
});