const API_KEY = 'db867705cfe7c66f4ce26df5e7ce3246';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/forecast';

export const fetchWeatherData = async (city) => {
    const response = await fetch(`${BASE_URL}?q=${city}&units=metric&appid=${API_KEY}`);
    if (!response.ok) throw new Error('Failed to fetch weather data');
    const data = await response.json();
    return data;
};
