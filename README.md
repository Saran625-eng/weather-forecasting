# 🌤️ Weather Forecast Web Application

A beautiful, modern weather forecasting web application built with vanilla HTML, CSS, and JavaScript. Get real-time weather information and 5-day forecasts for any city worldwide.

> **🎯 Showcase Ready:** This project is production-ready and perfect for your portfolio! See [SHOWCASE.md](SHOWCASE.md) for details.

![Weather App](https://img.shields.io/badge/Status-Production%20Ready-success)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ Features

- **Current Weather Display**
  - City name and location
  - Current temperature with weather icon
  - Weather condition description
  - Humidity percentage
  - Wind speed

- **5-Day Forecast**
  - Daily weather predictions
  - Temperature highs
  - Weather conditions
  - Weather icons

- **User Experience**
  - Automatic geolocation detection on page load
  - City search functionality
  - Temperature unit toggle (Celsius/Fahrenheit)
  - Dynamic background that changes based on weather conditions
  - Responsive design for all devices
  - Loading spinner during API calls
  - Error handling for invalid cities

- **Advanced Features** ⭐
  - **Favorites System** - Save your favorite cities with one click
  - **Recent Searches** - Quick access to last 5 searched cities
  - **Share Functionality** - Share weather data via Web Share API
  - **PWA Ready** - Install as mobile app (Progressive Web App)
  - **LocalStorage** - Data persists across sessions

- **Modern UI Design**
  - Glassmorphism design with backdrop blur effects
  - Smooth animations and transitions
  - Gradient backgrounds
  - Professional and clean interface

## 🛠️ Technologies Used

- **HTML5** - Semantic markup structure
- **CSS3** - Modern styling with glassmorphism effects, animations, and responsive design
- **Vanilla JavaScript** - ES6+ features including async/await, fetch API
- **OpenWeatherMap API** - Weather data provider

## 📋 Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- An OpenWeatherMap API key (free tier available)
- A web server (for local development) or hosting service (for deployment)

## 🚀 Setup Instructions

### Step 1: Clone or Download

Download the project files to your local machine or clone the repository:

```bash
git clone <repository-url>
cd weather-app
```

### Step 2: Get OpenWeatherMap API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/)
2. Sign up for a free account
3. Navigate to the API keys section
4. Copy your API key

### Step 3: Add API Key

1. Open `script.js` file
2. Find the line: `const API_KEY = 'YOUR_API_KEY_HERE';`
3. Replace `YOUR_API_KEY_HERE` with your actual API key:

```javascript
const API_KEY = 'your-actual-api-key-here';
```

### Step 4: Run the Application

#### Option A: Using a Local Server (Recommended)

**Using Python:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Using Node.js (http-server):**
```bash
npx http-server -p 8000
```

**Using PHP:**
```bash
php -S localhost:8000
```

Then open your browser and navigate to: `http://localhost:8000`

#### Option B: Direct File Opening

Simply open `index.html` in your web browser (Note: Some features may not work due to CORS restrictions when opening files directly).

## 📸 Screenshots

### Desktop View
![Desktop View](screenshots/desktop.png)

### Mobile View
![Mobile View](screenshots/mobile.png)

### Weather Display
![Weather Display](screenshots/weather-display.png)

*Note: Add your own screenshots to the `screenshots/` folder*

## 🌐 Deployment Instructions

### Deploy to Netlify

1. **Prepare your files:**
   - Ensure all files are in the `weather-app` folder
   - Make sure your API key is set (or use environment variables)

2. **Using Netlify Drag & Drop:**
   - Go to [Netlify](https://www.netlify.com/)
   - Sign up or log in
   - Drag and drop your `weather-app` folder onto the Netlify dashboard
   - Your site will be live instantly!

3. **Using Netlify CLI:**
   ```bash
   # Install Netlify CLI
   npm install -g netlify-cli

   # Navigate to project directory
   cd weather-app

   # Deploy
   netlify deploy --prod
   ```

4. **Using Git:**
   - Push your code to GitHub/GitLab/Bitbucket
   - Connect your repository to Netlify
   - Netlify will automatically deploy on every push

### Environment Variables (Optional)

For better security, you can use Netlify's environment variables:

1. Go to Site settings → Environment variables
2. Add a variable: `OPENWEATHER_API_KEY` with your API key value
3. Update `script.js` to use the environment variable (requires build process)

### Deploy to Other Platforms

- **Vercel:** Similar to Netlify, drag & drop or connect via Git
- **GitHub Pages:** Push to GitHub and enable Pages in repository settings
- **Firebase Hosting:** Use Firebase CLI to deploy
- **AWS S3 + CloudFront:** Upload files to S3 bucket and configure CloudFront

## 📁 Project Structure

```
weather-app/
├── index.html          # Main HTML structure
├── style.css           # All styling and animations
├── script.js           # JavaScript functionality and API calls
└── README.md           # Project documentation
```

## 🔧 API Information

This application uses the OpenWeatherMap API:

- **Current Weather API:** `https://api.openweathermap.org/data/2.5/weather`
- **5-Day Forecast API:** `https://api.openweathermap.org/data/2.5/forecast`

### API Parameters Used:
- `q` - City name
- `appid` - Your API key
- `units` - Temperature units (metric for Celsius)

### Rate Limits:
- Free tier: 60 calls/minute
- 1,000,000 calls/month

## 🎯 Future Improvements

- [ ] Add weather maps integration
- [ ] Implement hourly forecast
- [ ] Add weather alerts and notifications
- [ ] Save favorite cities to localStorage
- [ ] Add weather history/charts
- [ ] Implement dark/light theme toggle
- [ ] Add more weather details (pressure, visibility, UV index)
- [ ] Add weather animations based on conditions
- [ ] Implement PWA (Progressive Web App) features
- [ ] Add unit conversion for wind speed (km/h, mph, m/s)
- [ ] Implement weather comparison between cities
- [ ] Add share functionality for weather data

## 🐛 Troubleshooting

### API Key Issues
- Ensure your API key is correctly placed in `script.js`
- Verify your API key is active on OpenWeatherMap
- Check if you've exceeded the free tier rate limits

### CORS Errors
- Use a local server instead of opening files directly
- Ensure you're using HTTPS when deployed

### Geolocation Not Working
- Check browser permissions for location access
- Some browsers require HTTPS for geolocation
- User must grant location permissions

### Weather Data Not Loading
- Check browser console for error messages
- Verify internet connection
- Ensure API key is valid and not expired

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [OpenWeatherMap](https://openweathermap.org/) for providing weather data API
- Design inspiration from modern glassmorphism UI trends

## 📦 Export & Showcase

### Export Project for Portfolio

**Windows:**
```powershell
# Double-click export.bat or run:
.\export-project.ps1
```

This creates a clean, showcase-ready package with:
- All source files
- Deployment configurations
- Documentation
- ZIP archive for easy sharing

### Showcase Features

This project is perfect for:
- ✅ Portfolio showcase
- ✅ Job applications
- ✅ GitHub repositories
- ✅ Client demos
- ✅ Learning projects

See [SHOWCASE.md](SHOWCASE.md) for detailed showcase documentation.

## 📧 Support

For issues, questions, or contributions, please open an issue on the repository or contact the maintainer.

---

**Made with ❤️ using vanilla HTML, CSS, and JavaScript**
