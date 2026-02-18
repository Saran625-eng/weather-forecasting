// API Configuration
const API_KEY = '7a2c92b62fd471c39d131004ae34c963';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// DOM Elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const unitToggle = document.getElementById('unitToggle');
const loadingSpinner = document.getElementById('loadingSpinner');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.querySelector('.error-text');
const currentWeather = document.getElementById('currentWeather');
const forecastSection = document.getElementById('forecastSection');
const forecastContainer = document.getElementById('forecastContainer');

// Weather display elements
const cityName = document.getElementById('cityName');
const currentDate = document.getElementById('currentDate');
const weatherIcon = document.getElementById('weatherIcon');
const temperature = document.getElementById('temperature');
const weatherCondition = document.getElementById('weatherCondition');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');

// State
let isCelsius = true;
let currentCityData = null;

// LocalStorage keys
const STORAGE_KEYS = {
    FAVORITES: 'weatherApp_favorites',
    RECENT: 'weatherApp_recent'
};

// DOM Elements for new features
const shareBtn = document.getElementById('shareBtn');
const favoriteBtn = document.getElementById('favoriteBtn');
const favoriteIcon = document.getElementById('favoriteIcon');
const recentSearches = document.getElementById('recentSearches');
const recentItems = document.getElementById('recentItems');
const favorites = document.getElementById('favorites');
const favoriteItems = document.getElementById('favoriteItems');
const recentCitiesDatalist = document.getElementById('recentCities');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    // Event listeners
    searchBtn.addEventListener('click', handleSearch);
    cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    unitToggle.addEventListener('change', handleUnitToggle);
    shareBtn.addEventListener('click', handleShare);
    favoriteBtn.addEventListener('click', toggleFavorite);

    // Load saved data
    loadRecentSearches();
    loadFavorites();
    renderQuickAccess();

    // Try to get user's location on page load
    getLocationWeather();
});

// Get user's location and fetch weather
function getLocationWeather() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                fetchWeatherByCoords(lat, lon);
            },
            (error) => {
                // If geolocation fails, don't show error, just wait for user input
                console.log('Geolocation not available:', error.message);
            }
        );
    }
}

// Fetch weather by coordinates
async function fetchWeatherByCoords(lat, lon) {
    try {
        showLoading();
        hideError();

        const currentUrl = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
        const forecastUrl = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

        const [currentResponse, forecastResponse] = await Promise.all([
            fetch(currentUrl),
            fetch(forecastUrl)
        ]);

        if (!currentResponse.ok) {
            const errorData = await currentResponse.json().catch(() => ({}));
            if (currentResponse.status === 401) {
                throw new Error('Invalid API key. Please check your API key in script.js');
            } else if (currentResponse.status === 429) {
                throw new Error('API rate limit exceeded. Please try again later.');
            } else {
                throw new Error(errorData.message || 'Failed to fetch weather data');
            }
        }

        if (!forecastResponse.ok) {
            throw new Error('Failed to fetch forecast data');
        }

        const currentData = await currentResponse.json();
        const forecastData = await forecastResponse.json();

        displayCurrentWeather(currentData);
        displayForecast(forecastData);
        updateBackground(currentData.weather[0].main);
    } catch (error) {
        // Don't show error for geolocation failures, just silently fail
        console.error('Geolocation weather fetch error:', error);
        hideLoading();
    }
}

// Handle search button click
async function handleSearch() {
    const city = cityInput.value.trim();
    
    if (!city) {
        showError('Please enter a city name');
        return;
    }

    try {
        showLoading();
        hideError();
        clearPreviousData();

        const currentUrl = `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
        const forecastUrl = `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

        const [currentResponse, forecastResponse] = await Promise.all([
            fetch(currentUrl),
            fetch(forecastUrl)
        ]);

        if (!currentResponse.ok) {
            const errorData = await currentResponse.json().catch(() => ({}));
            if (currentResponse.status === 401) {
                throw new Error('Invalid API key. Please check your API key in script.js and make sure it\'s activated.');
            } else if (currentResponse.status === 404) {
                throw new Error('City not found. Please check the spelling and try again.');
            } else if (currentResponse.status === 429) {
                throw new Error('API rate limit exceeded. Please try again later.');
            } else {
                throw new Error(errorData.message || 'Failed to fetch weather data. Please try again.');
            }
        }

        if (!forecastResponse.ok) {
            throw new Error('Failed to fetch forecast data. Please try again.');
        }

        const currentData = await currentResponse.json();
        const forecastData = await forecastResponse.json();

        displayCurrentWeather(currentData);
        displayForecast(forecastData);
        updateBackground(currentData.weather[0].main);
        
        // Clear input
        cityInput.value = '';
    } catch (error) {
        showError(error.message);
        console.error('Error:', error);
    } finally {
        hideLoading();
    }
}

// Display current weather
function displayCurrentWeather(data) {
    currentCityData = data;
    const cityKey = `${data.name}, ${data.sys.country}`;
    
    cityName.textContent = cityKey;
    
    // Format date
    const date = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    currentDate.textContent = date.toLocaleDateString('en-US', options);

    // Weather icon
    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    weatherIcon.alt = data.weather[0].description;

    // Temperature
    updateTemperature(data.main.temp);

    // Weather condition
    weatherCondition.textContent = data.weather[0].description;

    // Humidity
    humidity.textContent = `${data.main.humidity}%`;

    // Wind speed
    const windSpeedMs = data.wind.speed;
    const windSpeedKmh = (windSpeedMs * 3.6).toFixed(1);
    windSpeed.textContent = `${windSpeedKmh} km/h`;

    // Update favorite button state
    updateFavoriteButton(cityKey);
    
    // Add to recent searches
    addToRecentSearches(cityKey);

    // Show weather card
    currentWeather.style.display = 'block';
    renderQuickAccess();
}

// Display 5-day forecast
function displayForecast(data) {
    forecastContainer.innerHTML = '';

    // Group forecasts by date (API returns 3-hour intervals)
    const dailyForecasts = {};
    
    data.list.forEach(item => {
        const date = new Date(item.dt * 1000);
        const dateKey = date.toDateString();
        
        // Get forecast for noon (12:00) of each day, or first available
        if (!dailyForecasts[dateKey] || 
            (date.getHours() >= 12 && date.getHours() < 15)) {
            dailyForecasts[dateKey] = item;
        }
    });

    // Get next 5 days
    const forecastDates = Object.keys(dailyForecasts).slice(0, 5);

    forecastDates.forEach(dateKey => {
        const forecast = dailyForecasts[dateKey];
        const date = new Date(forecast.dt * 1000);
        
        const forecastCard = document.createElement('div');
        forecastCard.className = 'forecast-card';

        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
        const dayDate = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

        const iconCode = forecast.weather[0].icon;
        const temp = isCelsius ? forecast.main.temp : celsiusToFahrenheit(forecast.main.temp);
        const unit = isCelsius ? '°C' : '°F';

        forecastCard.innerHTML = `
            <div class="forecast-date">${dayName}<br>${dayDate}</div>
            <img src="https://openweathermap.org/img/wn/${iconCode}@2x.png" 
                 alt="${forecast.weather[0].description}" 
                 class="forecast-icon">
            <div class="forecast-temp">${Math.round(temp)}${unit}</div>
            <div class="forecast-condition">${forecast.weather[0].description}</div>
        `;

        forecastContainer.appendChild(forecastCard);
    });

    forecastSection.style.display = 'block';
}

// Update temperature display
function updateTemperature(tempCelsius) {
    const temp = isCelsius ? tempCelsius : celsiusToFahrenheit(tempCelsius);
    const unit = isCelsius ? '°C' : '°F';
    temperature.textContent = `${Math.round(temp)}${unit}`;
}

// Handle unit toggle
function handleUnitToggle() {
    isCelsius = !unitToggle.checked;
    
    // Update current temperature if displayed
    if (currentWeather.style.display !== 'none') {
        const tempText = temperature.textContent;
        const tempValue = parseFloat(tempText);
        
        if (!isNaN(tempValue)) {
            // Extract current temp value from displayed text
            const currentTemp = isCelsius 
                ? fahrenheitToCelsius(tempValue) 
                : celsiusToFahrenheit(tempValue);
            updateTemperature(currentTemp);
        }
    }

    // Update forecast temperatures
    const forecastCards = forecastContainer.querySelectorAll('.forecast-card');
    forecastCards.forEach(card => {
        const tempElement = card.querySelector('.forecast-temp');
        if (tempElement) {
            const tempText = tempElement.textContent;
            const tempValue = parseFloat(tempText);
            
            if (!isNaN(tempValue)) {
                const currentTemp = isCelsius 
                    ? fahrenheitToCelsius(tempValue) 
                    : celsiusToFahrenheit(tempValue);
                const unit = isCelsius ? '°C' : '°F';
                tempElement.textContent = `${Math.round(currentTemp)}${unit}`;
            }
        }
    });
}

// Temperature conversion functions
function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

function fahrenheitToCelsius(fahrenheit) {
    return (fahrenheit - 32) * 5/9;
}

// Update background based on weather condition
function updateBackground(weatherMain) {
    const body = document.body;
    let gradient = '';

    switch(weatherMain.toLowerCase()) {
        case 'clear':
            gradient = 'linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #4facfe 100%)';
            break;
        case 'clouds':
            gradient = 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)';
            break;
        case 'rain':
        case 'drizzle':
            gradient = 'linear-gradient(135deg, #4facfe 0%, #00f2fe 50%, #667eea 100%)';
            break;
        case 'thunderstorm':
            gradient = 'linear-gradient(135deg, #2c3e50 0%, #34495e 50%, #667eea 100%)';
            break;
        case 'snow':
            gradient = 'linear-gradient(135deg, #e0e0e0 0%, #b0b0b0 50%, #90a4ae 100%)';
            break;
        case 'mist':
        case 'fog':
        case 'haze':
            gradient = 'linear-gradient(135deg, #bdc3c7 0%, #95a5a6 50%, #7f8c8d 100%)';
            break;
        default:
            gradient = 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)';
    }

    body.style.background = gradient;
}

// Show loading spinner
function showLoading() {
    loadingSpinner.style.display = 'block';
    currentWeather.style.display = 'none';
    forecastSection.style.display = 'none';
}

// Hide loading spinner
function hideLoading() {
    loadingSpinner.style.display = 'none';
}

// Show error message
function showError(message) {
    errorText.textContent = message;
    errorMessage.style.display = 'flex';
    currentWeather.style.display = 'none';
    forecastSection.style.display = 'none';
}

// Hide error message
function hideError() {
    errorMessage.style.display = 'none';
}

// Clear previous data
function clearPreviousData() {
    currentWeather.style.display = 'none';
    forecastSection.style.display = 'none';
    forecastContainer.innerHTML = '';
}

// ==================== ADVANCED FEATURES ====================

// Favorites Management
function getFavorites() {
    const favorites = localStorage.getItem(STORAGE_KEYS.FAVORITES);
    return favorites ? JSON.parse(favorites) : [];
}

function saveFavorites(favorites) {
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
}

function addToFavorites(city) {
    const favorites = getFavorites();
    if (!favorites.includes(city)) {
        favorites.push(city);
        saveFavorites(favorites);
        renderQuickAccess();
    }
}

function removeFromFavorites(city) {
    const favorites = getFavorites();
    const filtered = favorites.filter(f => f !== city);
    saveFavorites(filtered);
    renderQuickAccess();
}

function isFavorite(city) {
    return getFavorites().includes(city);
}

function toggleFavorite() {
    if (!currentCityData) return;
    
    const cityKey = `${currentCityData.name}, ${currentCityData.sys.country}`;
    
    if (isFavorite(cityKey)) {
        removeFromFavorites(cityKey);
    } else {
        addToFavorites(cityKey);
    }
    
    updateFavoriteButton(cityKey);
}

function updateFavoriteButton(cityKey) {
    if (isFavorite(cityKey)) {
        favoriteBtn.classList.add('active');
        favoriteIcon.textContent = '⭐';
        favoriteBtn.title = 'Remove from favorites';
    } else {
        favoriteBtn.classList.remove('active');
        favoriteIcon.textContent = '☆';
        favoriteBtn.title = 'Add to favorites';
    }
}

// Recent Searches Management
function getRecentSearches() {
    const recent = localStorage.getItem(STORAGE_KEYS.RECENT);
    return recent ? JSON.parse(recent) : [];
}

function saveRecentSearches(recent) {
    localStorage.setItem(STORAGE_KEYS.RECENT, JSON.stringify(recent));
}

function addToRecentSearches(city) {
    const recent = getRecentSearches();
    // Remove if already exists
    const filtered = recent.filter(c => c !== city);
    // Add to beginning
    filtered.unshift(city);
    // Keep only last 5
    const limited = filtered.slice(0, 5);
    saveRecentSearches(limited);
    
    // Update datalist
    updateRecentCitiesDatalist();
}

function loadRecentSearches() {
    updateRecentCitiesDatalist();
}

function updateRecentCitiesDatalist() {
    const recent = getRecentSearches();
    recentCitiesDatalist.innerHTML = recent.map(city => 
        `<option value="${city}">`
    ).join('');
}

function renderQuickAccess() {
    const recent = getRecentSearches();
    const favs = getFavorites();
    
    // Render recent searches
    if (recent.length > 0) {
        recentSearches.style.display = 'flex';
        recentItems.innerHTML = recent.map(city => `
            <div class="quick-item" onclick="searchCity('${city}')">
                ${city}
            </div>
        `).join('');
    } else {
        recentSearches.style.display = 'none';
    }
    
    // Render favorites
    if (favs.length > 0) {
        favorites.style.display = 'flex';
        favoriteItems.innerHTML = favs.map(city => `
            <div class="quick-item" onclick="searchCity('${city}')">
                ⭐ ${city}
                <button class="remove-btn" onclick="event.stopPropagation(); removeFavorite('${city}')" title="Remove">×</button>
            </div>
        `).join('');
    } else {
        favorites.style.display = 'none';
    }
}

function loadFavorites() {
    renderQuickAccess();
}

// Search city from quick access
function searchCity(city) {
    cityInput.value = city;
    handleSearch();
}

// Remove favorite from quick access
function removeFavorite(city) {
    removeFromFavorites(city);
    if (currentCityData) {
        const cityKey = `${currentCityData.name}, ${currentCityData.sys.country}`;
        if (cityKey === city) {
            updateFavoriteButton(cityKey);
        }
    }
}

// Share functionality
async function handleShare() {
    if (!currentCityData) {
        showError('No weather data to share');
        return;
    }
    
    const city = `${currentCityData.name}, ${currentCityData.sys.country}`;
    const temp = Math.round(currentCityData.main.temp);
    const condition = currentCityData.weather[0].description;
    const unit = isCelsius ? '°C' : '°F';
    
    const shareText = `🌤️ Weather in ${city}: ${temp}${unit}, ${condition}. Check it out!`;
    const shareUrl = window.location.href;
    
    const shareData = {
        title: `Weather in ${city}`,
        text: shareText,
        url: shareUrl
    };
    
    try {
        if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
            await navigator.share(shareData);
        } else {
            // Fallback: Copy to clipboard
            const fullText = `${shareText}\n${shareUrl}`;
            await navigator.clipboard.writeText(fullText);
            
            // Show temporary success message
            const originalText = shareBtn.innerHTML;
            shareBtn.innerHTML = '✓ Copied!';
            shareBtn.style.background = 'rgba(76, 175, 80, 0.3)';
            setTimeout(() => {
                shareBtn.innerHTML = originalText;
                shareBtn.style.background = '';
            }, 2000);
        }
    } catch (error) {
        console.error('Share failed:', error);
        // Fallback to clipboard
        try {
            await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
            showError('Link copied to clipboard!');
        } catch (clipboardError) {
            showError('Unable to share. Please copy the URL manually.');
        }
    }
}
