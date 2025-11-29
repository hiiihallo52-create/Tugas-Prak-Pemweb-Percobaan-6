const API_URL = "https://api.openweathermap.org/data/2.5/";

async function fetchWeather(city) {
    if (!city) return;

    const res = await fetch(`${API_URL}weather?q=${city}&appid=${API_KEY}&units=metric&lang=id`);
    const data = await res.json();

    document.getElementById("cityName").textContent = data.name;
    document.getElementById("temperature").textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById("condition").textContent = data.weather[0].description;
    document.getElementById("humidity").textContent = `${data.main.humidity}%`;
    document.getElementById("wind").textContent = `${data.wind.speed} km/h`;
    document.getElementById("weatherIcon").src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    document.getElementById("dateTime").textContent =
        new Date().toLocaleString("id-ID");

    fetchForecast(city);
}

async function fetchForecast(city) {
    const res = await fetch(`${API_URL}forecast?q=${city}&appid=${API_KEY}&units=metric&lang=id`);
    const data = await res.json();

    const container = document.getElementById("forecastContainer");
    container.innerHTML = "";

    const filtered = data.list.filter(i => i.dt_txt.includes("12:00:00"));

    filtered.slice(0, 5).forEach(day => {
        const card = document.createElement("div");
        card.className =
            "p-4 rounded-2xl bg-cardbg backdrop-blur-xl shadow-xl text-center";

        card.innerHTML = `
            <p class="font-semibold">${new Date(day.dt_txt).toLocaleDateString("id-ID", { weekday: "long" })}</p>
            <img class="mx-auto w-14" src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png" />
            <p class="mt-1">${Math.round(day.main.temp_min)}° / ${Math.round(day.main.temp_max)}°</p>
            <p class="text-gray-600 text-sm">${day.weather[0].description}</p>
        `;

        container.appendChild(card);
    });
}