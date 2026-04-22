import { fetchWeatherData } from './api.js';

const searchBtn = document.querySelector('#searchBtn');
const cityInput = document.querySelector('#cityInput');
const weatherInfo = document.querySelector('#weatherInfo');
let myChart;

const updateUI = (data) => {
    const { name, country } = data.city;
    const { temp, humidity } = data.list[0].main;
    const { description } = data.list[0].weather[0];

    weatherInfo.innerHTML = `
        <h3>${name}, ${country}</h3>
        <p>Currently <strong>${temp}°C</strong> with ${description}.</p>
        <p>Humidity: ${humidity}%</p>
    `;
    renderChart(data.list);
};

 const renderChart = (forecastList) => {
    const ctx = document.getElementById('weatherChart').getContext('2d');
    const dailyData = forecastList.filter((_, index) => index % 8 === 0);
    const labels = dailyData.map(item => {
        const date = new Date(item.dt_txt);
        return date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' });
    });
    const temps = dailyData.map(item => item.main.temp);
    if (myChart) myChart.destroy();
    myChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: '5-Day Forecast (°C)',
                data: temps,
                borderColor: '#42a5f5',
                backgroundColor: 'rgba(66, 165, 245, 0.2)',
                fill: true,
                tension: 0.4, 

            }]
        },
        options: {
            scales: {
                y: { beginAtZero: false }
            }
        }
    });
};

searchBtn.addEventListener('click', () => {
    const city = cityInput.value;
    fetchWeatherData(city)
        .then(data => updateUI(data))
        .catch(err => {
            weatherInfo.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
        });
});
