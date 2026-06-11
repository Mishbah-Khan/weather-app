// https://api.openweathermap.org/data/2.5/weather?q={city}&units=metric&appid={API_KEY}

// https://openweathermap.org/img/wn/${icon}@4x.png

const API_KEY = '78e4b48d3b79fedfce2b915354693953';


const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');

const feedbackArea = document.getElementById('feedbackArea');
const weatherPanel = document.getElementById('weatherPanel');
const cityName = document.getElementById('cityName');
const countryName = document.getElementById('countryName');
const currentDate = document.getElementById('currentDate');
const weatherIconEmoji = document.getElementById('weatherIconEmoji');
const temperature = document.getElementById('temperature');
const conditionText = document.getElementById('conditionText');
const weatherDescription = document.getElementById('weatherDescription');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const pressure = document.getElementById('pressure');
const visibility = document.getElementById('visibility');
const feelsLike = document.getElementById('feelsLike');
const windDir = document.getElementById('windDir');
weatherPanel.style.display = "none";

function errorMessage(errorText) {
    feedbackArea.innerHTML = `<span class="errorText">${errorText} </span>`
    feedbackArea.style.display = 'block';

    setTimeout(() => {
        feedbackArea.style.display = 'none';
    }, 3000);

}
function loadingMessage() {
    feedbackArea.innerHTML = `<span class="loadingText">Loading...</span>`;
    feedbackArea.style.display = "block";
}

function localDate(dateTime, timezone) {
    const rajshahiTZ = 21600;
    const utcTimeZone = dateTime - rajshahiTZ;
    const localTimestamp = utcTimeZone + timezone;
    const date = new Date(localTimestamp * 1000);

    return {
        date: date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    };
}

async function getWeatherData() {

    loadingMessage()

    weatherPanel.style.display = "none";
    const city = cityInput.value;
    if (!city) {
        errorMessage("City name is required!");
        return;
    }
    try {
        const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`);
        const data = await res.json();

        if (data.cod === '404') {
            errorMessage(data.message);
            return;
        }
        const dateTime = data.dt;
        const timezone = data.timezone;
        const country = data.sys.country;
        const icon = data.weather[0].icon;
        const weatherCondition = data.weather[0].main;
        const description = data.weather[0].description;
        const visibilityKM = data.visibility / 1000;
        const humidityPercent = data.main.humidity;
        const windSpeedKmh = (data.wind.speed * 3.6).toFixed(1);
        const date = localDate(dateTime, timezone);
        let humidityText;
        
        
        weatherIconEmoji.innerHTML = `<span style="font-size: 4rem;"><img src="https://openweathermap.org/img/wn/${icon}@4x.png" alt="${weatherCondition}" ></span>`;

        if (humidityPercent <= 30) {
            humidityText = "Dry 🏜️";
        }else if (humidityPercent > 30 && humidityPercent <= 50) {
            humidityText = "Comfortable 😊";
        }else if (humidityPercent > 50 && humidityPercent <= 70) {
            humidityText = "Slightly Humid 💧";
        }else if (humidityPercent > 70 && humidityPercent <= 85) {
            humidityText = "Humid 🌊";
        }else{
            humidityText = "Very Humid ☔";
        }

        currentDate.innerText = date.date;
        cityName.innerText = data.name;
        countryName.innerText = country;
        temperature.innerText = data.main.temp;
        visibility.innerText = visibilityKM;



        humidity.innerHTML = `<span >${humidityPercent}</span>
            <span class="detail-unit">%</span> <br />
            <span class="detail-unit">${humidityText}</span>`;
        pressure.innerText = data.main.pressure;
        windSpeed.innerText = windSpeedKmh;

        conditionText.innerText = weatherCondition;
        weatherDescription.innerText = description;
        feelsLike.innerText = data.main.feels_like;



        feedbackArea.style.display = "none";
        weatherPanel.style.display = "block";


    } catch (error) {
        errorMessage('Something went wrong during fetch weather');
    }
}

searchBtn.addEventListener('click', () => getWeatherData());

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') getWeatherData();
});