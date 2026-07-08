# Weather & Movie Search App

A modern, responsive web application that combines a Weather Finder and Movie Search tool in one polished interface.

## Features

- Search weather by city using the OpenWeatherMap API
- Display current temperature, weather conditions, humidity, wind speed, and last update time
- Search movies using the OMDB API
- View movie posters, release year, ratings, genre, director, actors, and plot
- Responsive UI with animated background, glassmorphism cards, and clean mobile layout
- Friendly error handling for empty search and missing results

## Built With

- HTML5
- CSS3
- JavaScript (ES6+)
- OpenWeatherMap API
- OMDB API

## Project Structure

- `index.html` — main app layout and UI markup
- `style.css` — modern design, responsive grid, cards, and animations
- `script.js` — app logic, async API calls, DOM updates, and user interaction
- `helper.js` — reusable fetch helper for clean API requests

## How to Use

1. Open `index.html` in your browser.
2. In the Weather section, type a city name and click **Search Weather**.
3. In the Movie section, type a movie title and click **Search Movies**.
4. Click any movie result poster to load full movie details.

## Notes for Submission

- This project demonstrates JavaScript ES6 concepts including modules, async/await, template literals, destructuring, and DOM manipulation.
- The interface is fully responsive and works on desktop and mobile screens.
- Be sure the API keys in `script.js` are valid if testing locally.
- If the movie search returns an authorization error, replace the OMDB key with your own valid key from http://www.omdbapi.com/apikey.aspx.
- Use a local server (Live Server, VS Code extension, or Python `http.server`) when opening the app, since module imports can behave inconsistently over `file://`.

## Credits

Made for a Weather + Movie Search minor project assessment.
