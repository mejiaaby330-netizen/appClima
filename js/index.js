const searchForm = document.querySelector('.search-loaction');
const cityValue = document.querySelector('.search-loaction input');
const cityName = document.querySelector('.city-name p');
const cardBody = document.querySelector('.card-body');
const timeImage = document.querySelector('.time');

const spitOutCelcius = (k) => Math.round(k - 273.15);

const getBackground = (dt) => {
    const date = new Date(dt * 1000);
    const hour = date.getHours();

    if (hour >= 6 && hour < 18) {
        return 'img/day_image.svg';
    } else {
        return 'img/night_image.svg';
    }
};

const updateWeatherApp = (city) => {
    const icon = city.weather[0].icon;

    cityName.textContent = city.name;

    cardBody.innerHTML = `
    <div class="card-mid row">
        <div class="col-8 text-center temp">
          <span>${spitOutCelcius(city.main.temp)}°C</span>
        </div>
        <div class="col-4 condition-temp">
          <p class="condition">${city.weather[0].description}</p>
          <p class="high">${spitOutCelcius(city.main.temp_max)}°C</p>
          <p class="low">${spitOutCelcius(city.main.temp_min)}°C</p>
        </div>
    </div>

    <div class="icon-container card shadow mx-auto">
        <img src="http://openweathermap.org/img/wn/${icon}@2x.png">
    </div>

   <div class="card-bottom px-5 py-4 row">
    <div class="col text-center">
      <p>${spitOutCelcius(city.main.feels_like)}°C</p>
      <span>Sensación térmica</span>
    </div>

    <div class="col text-center">
      <p>${city.main.humidity}%</p>
      <span>Humedad</span>
    </div>

    <div class="col text-center">
      <p>${city.wind.speed} m/s</p>
      <span>Viento</span>
    </div>
</div>
    `;
    
    timeImage.src = getBackground(city.dt);
};

const displayForecast = (data) => {

    const container = document.querySelector('.forecast');
    container.innerHTML = "";

    const usedDays = [];
    let daysHTML = "";

    const today = new Date();
    const todayKey = today.getFullYear() + '-' + (today.getMonth()+1) + '-' + today.getDate();

    data.list.forEach(d => {

        const date = new Date(d.dt * 1000);
        const dayKey = date.getFullYear() + '-' + (date.getMonth()+1) + '-' + date.getDate();

        if (dayKey === todayKey) return;
        if (usedDays.includes(dayKey)) return;

        usedDays.push(dayKey);

        const icon = d.weather[0].icon;

        const weather = d.weather[0].main;


        let dayName = date.toLocaleDateString('es-ES', { weekday: 'long' });
dayName = dayName.charAt(0).toUpperCase() + dayName.slice(1);


        daysHTML += `
        <div class="mini-day ">
        

    <img src="https://openweathermap.org/img/wn/${icon}@2x.png">

    <p class="day-name">${dayName}</p>

    <p class="temp">${spitOutCelcius(d.main.temp)}°</p>

    <p class="minmax">
        ↑${spitOutCelcius(d.main.temp_max)}° ↓${spitOutCelcius(d.main.temp_min)}°
    </p>

    <div class="extra-info">
        <div>🌡 ${spitOutCelcius(d.main.feels_like)}°</div>    <span class="label">Sensación térmica</span>
        <div>💧 ${d.main.humidity}%</div>    <span class="label">Humedad</span>
        <div>🌬 ${d.wind.speed} m/s</div>  <span class="label">Viento</span>
    </div>

</div>

        `;
    });

    container.innerHTML = `
        <div class="forecast-modern card shadow-lg p-3">

            <h4 class="text-center mb-3 titulo-dias">
                Pronóstico de los próximos 5 días
            </h4>

            <div class="days-scroll">
                ${daysHTML}
            </div>

        </div>
    `;
};

searchForm.addEventListener('submit', e => {
    e.preventDefault();

    const city = cityValue.value.trim();
    searchForm.reset();

    // ✅ MOSTRAR EL TÍTULO
    document.getElementById('tituloForecast').style.display = 'block';

    requestCity(city).then(updateWeatherApp);
    requestForecast(city).then(displayForecast);
});

