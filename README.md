# Axios App — Image Gallery & Weather

A React application that integrates two REST APIs using Axios:
- **Pixabay** for image search
- **OpenWeatherMap** for weather data

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up your API keys

Copy the example environment file and fill in your keys:

```bash
cp .env.example .env
```

Then edit `.env`:

```
REACT_APP_PIXABAY_API_KEY=your_pixabay_api_key_here
REACT_APP_WEATHER_API_KEY=your_openweather_api_key_here
```

**How to get API keys:**
- Pixabay: Register at https://pixabay.com/accounts/register/ → API tab
- OpenWeather: Register at https://openweathermap.org/appid → API Keys

> ⚠️ Never commit your `.env` file to version control. It is already in `.gitignore`.

### 3. Start the app

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Top navigation / tab switcher
│   ├── SearchBar.jsx       # Reusable search input
│   ├── GalleryPage.jsx     # Image search page
│   ├── ImageGallery.jsx    # Responsive image grid + pagination
│   ├── ImageCard.jsx       # Single image card
│   ├── WeatherPage.jsx     # Weather lookup page
│   ├── WeatherCard.jsx     # Weather data display card
│   └── Shared.jsx          # ErrorMessage & LoadingSpinner
├── hooks/
│   ├── usePixabay.js       # Custom hook for Pixabay API
│   └── useWeather.js       # Custom hook for OpenWeather API
├── styles/
│   └── global.css          # CSS variables, resets, animations
├── App.js                  # Root component with tab routing
└── index.js                # React entry point
```

---

## ✨ Features

- 🖼 **Image search** with keyword, responsive grid, tags, pagination
- 🌤 **Weather lookup** with temperature, humidity, wind, pressure, visibility
- 🎨 Dark theme with ambient glow effects
- ⚡ Loading and error states on all async operations
- 📱 Responsive design (mobile-friendly)
- 🔐 API keys stored securely in `.env`
