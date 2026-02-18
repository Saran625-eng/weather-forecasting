# 🚀 Quick Start Guide

## Step 1: Add Your API Key

1. **Get your API key:**
   - Visit: https://openweathermap.org/api
   - Click "Sign Up" (top right)
   - Create a free account
   - Verify your email
   - Go to: https://home.openweathermap.org/api_keys
   - Copy your API key (may take a few minutes to activate)

2. **Add API key to script.js:**
   - Open `script.js` file
   - Find line 2: `const API_KEY = 'YOUR_API_KEY_HERE';`
   - Replace `YOUR_API_KEY_HERE` with your actual API key
   - Example: `const API_KEY = 'abc123def456ghi789';`
   - Save the file

## Step 2: Start Local Server

Choose ONE of these methods:

### Method 1: Python (If Installed)

**Python 3:**
```powershell
cd weather-app
python -m http.server 8000
```

**Python 2:**
```powershell
cd weather-app
python -m SimpleHTTPServer 8000
```

Then open: http://localhost:8000

---

### Method 2: Node.js (If Installed)

**Using http-server:**
```powershell
# Install globally (one time)
npm install -g http-server

# Run server
cd weather-app
http-server -p 8000
```

**Using npx (no installation needed):**
```powershell
cd weather-app
npx http-server -p 8000
```

Then open: http://localhost:8000

---

### Method 3: PHP (If Installed)

```powershell
cd weather-app
php -S localhost:8000
```

Then open: http://localhost:8000

---

### Method 4: VS Code Live Server Extension

1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. Browser opens automatically

---

### Method 5: Install Python (Easiest for Windows)

If you don't have Python:

1. **Download Python:**
   - Visit: https://www.python.org/downloads/
   - Download Python 3.x for Windows
   - **IMPORTANT:** Check "Add Python to PATH" during installation

2. **Verify installation:**
   ```powershell
   python --version
   ```

3. **Start server:**
   ```powershell
   cd weather-app
   python -m http.server 8000
   ```

4. **Open browser:**
   - Go to: http://localhost:8000

---

## Step 3: Use the Application

1. **Allow location access** (optional):
   - Browser will ask for location permission
   - Click "Allow" to see weather for your location automatically

2. **Search for a city:**
   - Type a city name in the search box
   - Click "Search" or press Enter
   - View current weather and 5-day forecast

3. **Toggle temperature units:**
   - Use the toggle switch to switch between °C and °F

---

## Troubleshooting

### API Key Issues
- Make sure you copied the entire API key
- Wait a few minutes after creating account (key needs activation)
- Check for extra spaces before/after the key

### Server Won't Start
- Make sure you're in the `weather-app` folder
- Try a different port: `python -m http.server 8080`
- Check if port is already in use

### CORS Errors
- Always use a local server (don't open HTML file directly)
- Make sure you're using `http://localhost:8000` not `file://`

### Weather Not Loading
- Check browser console (F12) for errors
- Verify API key is correct
- Check internet connection
- Ensure API key is activated (may take 10-15 minutes)

---

## Need Help?

- Check browser console (Press F12) for error messages
- Verify API key at: https://home.openweathermap.org/api_keys
- Make sure you're using a local server, not opening file directly
