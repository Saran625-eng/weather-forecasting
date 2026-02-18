# Weather App Project Export Script
# Creates a clean, showcase-ready package of your project

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Weather App - Project Export" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$projectName = "weather-forecast-app"
$exportDir = "..\$projectName-export"
$timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
$exportDirWithTimestamp = "$exportDir-$timestamp"

# Create export directory
Write-Host "Creating export directory..." -ForegroundColor Yellow
New-Item -ItemType Directory -Force -Path $exportDirWithTimestamp | Out-Null

# Files to include
$filesToInclude = @(
    "index.html",
    "style.css",
    "script.js",
    "README.md",
    "manifest.json",
    "netlify.toml",
    "vercel.json",
    ".gitignore",
    "package.json"
)

# Copy files
Write-Host "Copying project files..." -ForegroundColor Yellow
foreach ($file in $filesToInclude) {
    if (Test-Path $file) {
        Copy-Item $file -Destination $exportDirWithTimestamp -Force
        Write-Host "  ✓ $file" -ForegroundColor Green
    }
}

# Create deployment guide
$deploymentGuide = @"
# 🚀 Deployment Guide

## Quick Deploy Options

### Option 1: Netlify (Recommended)
1. Go to https://app.netlify.com
2. Drag and drop this folder onto Netlify
3. Your app will be live in seconds!
4. Or connect your GitHub repo for auto-deploy

### Option 2: Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel` in this directory
3. Follow the prompts

### Option 3: GitHub Pages
1. Create a new GitHub repository
2. Upload all files
3. Go to Settings > Pages
4. Select main branch
5. Your app will be at: username.github.io/repo-name

### Option 4: Firebase Hosting
1. Install Firebase CLI: `npm i -g firebase-tools`
2. Run: `firebase init hosting`
3. Run: `firebase deploy`

## Before Deploying

⚠️ **IMPORTANT:** Update your API key in `script.js`:
- Line 2: Replace `YOUR_API_KEY_HERE` with your actual OpenWeatherMap API key
- Get your key at: https://home.openweathermap.org/api_keys

## Environment Variables (Optional)

For better security, use environment variables:
- Netlify: Site settings > Environment variables > Add `OPENWEATHER_API_KEY`
- Vercel: Project settings > Environment Variables

Then update script.js to read from environment (requires build process).
"@

$deploymentGuide | Out-File -FilePath "$exportDirWithTimestamp\DEPLOYMENT.md" -Encoding UTF8

# Create showcase README
$showcaseReadme = @"
# 🌤️ Weather Forecast App - Showcase Package

## 📦 What's Included

- ✅ Complete source code (HTML, CSS, JavaScript)
- ✅ Deployment configurations (Netlify, Vercel)
- ✅ PWA manifest for mobile app installation
- ✅ Advanced features (Favorites, Recent Searches, Share)
- ✅ Responsive design for all devices
- ✅ Production-ready code

## 🎯 Key Features

- **Current Weather Display** - Real-time weather data
- **5-Day Forecast** - Extended weather predictions
- **Favorites System** - Save your favorite cities
- **Recent Searches** - Quick access to recent cities
- **Share Functionality** - Share weather data
- **Geolocation** - Auto-detect your location
- **Unit Toggle** - Switch between Celsius/Fahrenheit
- **Dynamic Backgrounds** - Changes based on weather
- **PWA Ready** - Install as mobile app

## 🚀 Quick Start

1. **Get API Key:**
   - Visit: https://openweathermap.org/api
   - Sign up for free account
   - Get your API key

2. **Add API Key:**
   - Open `script.js`
   - Replace `YOUR_API_KEY_HERE` on line 2
   - Save file

3. **Deploy:**
   - See DEPLOYMENT.md for detailed instructions
   - Or drag folder to Netlify for instant deploy

## 📱 Live Demo

After deployment, your app will be live and ready to showcase!

## 🛠️ Technologies

- HTML5
- CSS3 (Glassmorphism design)
- Vanilla JavaScript (ES6+)
- OpenWeatherMap API
- LocalStorage API
- Web Share API
- Geolocation API

## 📄 License

MIT License - Feel free to use in your portfolio!

## 🙏 Credits

- Weather data: OpenWeatherMap
- Design: Modern glassmorphism UI
- Icons: Emoji/Unicode

---

**Built with ❤️ using vanilla web technologies**
"@

$showcaseReadme | Out-File -FilePath "$exportDirWithTimestamp\SHOWCASE.md" -Encoding UTF8

# Create .zip file
Write-Host ""
Write-Host "Creating ZIP archive..." -ForegroundColor Yellow
$zipPath = "$exportDirWithTimestamp.zip"
Compress-Archive -Path "$exportDirWithTimestamp\*" -DestinationPath $zipPath -Force

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Export Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Export location:" -ForegroundColor Yellow
Write-Host "  Folder: $exportDirWithTimestamp" -ForegroundColor White
Write-Host "  ZIP:    $zipPath" -ForegroundColor White
Write-Host ""
Write-Host "Ready for:" -ForegroundColor Yellow
Write-Host "  ✓ Portfolio showcase" -ForegroundColor Green
Write-Host "  ✓ GitHub upload" -ForegroundColor Green
Write-Host "  ✓ Deployment" -ForegroundColor Green
Write-Host "  ✓ Sharing" -ForegroundColor Green
Write-Host ""
