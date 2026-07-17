
const API_KEY = "304a77707c5a90ec77568da1c22f2cfe"
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const country = document.getElementById("country");
const currentDate = document.getElementById("currentDate");

const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const weatherMain = document.getElementById("weatherMain");
const description = document.getElementById("description");

const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");

const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");
const minTemp = document.getElementById("minTemp");
const maxTemp = document.getElementById("maxTemp");
const cloudiness = document.getElementById("cloudiness");

const loading = document.getElementById("loading");
const error = document.getElementById("error");



searchBtn.addEventListener("click",() => {
    const city = cityInput.value.trim();
    if(city==""){
        alert("Please enter a city name."); 
    }
    getWeather(city);
})

async function getWeather(city){
    try{
        showLoading();
        const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`;
        const response = await fetch(url);
        if(!response.ok){
            alert("City not found. Please enter a valid city name.");
        }
        const data = await response.json()
        displayWeather(data);
        hideLoading();
    }
    catch(err){
        hideLoading();
        alert("An error occurred while fetching weather data. Please try again later." ,err);
    }
}

function displayWeather(data){

    cityName.textContent = data.name;

    country.textContent = data.sys.country;

    currentDate.textContent =
    new Date().toDateString();


    temperature.textContent =
    `${Math.round(data.main.temp)}°C`;


    weatherMain.textContent =
    data.weather[0].main;


    description.textContent =
    data.weather[0].description;




    weatherIcon.src =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;


    feelsLike.textContent =
    `${data.main.feels_like}°C`;


    humidity.textContent =
    `${data.main.humidity}%`;


    windSpeed.textContent =
    `${data.wind.speed} m/s`;


    pressure.textContent =
    `${data.main.pressure} hPa`;


    visibility.textContent =
    `${data.visibility / 1000} km`;



    minTemp.textContent =
    `${data.main.temp_min}°C`;


    maxTemp.textContent =
    `${data.main.temp_max}°C`;


    cloudiness.textContent =
    `${data.clouds.all}%`;


    sunrise.textContent =
    convertTime(data.sys.sunrise);


    sunset.textContent =
    convertTime(data.sys.sunset);

    error.textContent="";


}



function showLoading(){
    loading.textContent = "Weather Data Loading...";
}
function hideLoading(){
    loading.textContent = "";
}

function convertTime(timestamp){

    const date = new Date(timestamp * 1000);


    return date.toLocaleTimeString([],{

        hour:"2-digit",
        minute:"2-digit"

    });

}


function getCurrentLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                console.log(position);

                const lat = position.coords.latitude;
                const lon = position.coords.longitude;

                console.log(lat, lon);

                getWeatherByCoords(lat, lon);
            },
            (error) => {
                console.log(error);
                getWeather("Gujranwala");
            }
        );
    } else {
        alert("Geolocation is not supported.");
    }
}

async function getWeatherByCoords(lat, lon) {
    try {
        showLoading();

        const url = `${BASE_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Failed to fetch weather data.");
        }

        const data = await response.json();

        displayWeather(data);
    } catch (err) {
        console.error(err);
        alert("Unable to fetch weather data.");
    } finally {
        hideLoading();
    }
}
    window.addEventListener("load",()=>{
    getCurrentLocation();
    })

