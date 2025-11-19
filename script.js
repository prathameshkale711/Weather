let apiKey = '331ca92302e15a439c9d10c2f72bc394';

let city = document.getElementById('city');
let country = document.getElementById('country');
let resultDiv = document.getElementById('weather-result');

document.getElementById('weather-form').addEventListener('submit', function(event) {
    event.preventDefault();
    let cityName = city.value;
    let countryCode = country.value;
    getWeather(cityName, countryCode);
});

async function getWeather(cityName, countryCode){
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName},${countryCode}&appid=${apiKey}&units=metric`;
    
    try{
        let response = await fetch(url);
        if(!response.ok){
            throw new Error('Network response was not ok ' + response.statusText);
        }
        let data = await response.json();
        displayWeather(data);
    } catch (error) {
        console.error('Error fetching weather data:', error);
    }
}

function displayWeather(data) {
    resultDiv.innerHTML = `
        <h2>Weather in ${data.name}</h2>
        <p>Temperature: ${data.main.temp} °C</p>
        <p>Condition: ${data.weather[0].description}</p>
    `;
}
