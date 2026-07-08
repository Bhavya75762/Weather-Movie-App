import { fetchJson } from './helper.js';

const weatherApiKey = 'ae7dde8f963d307b004e2f23fb8c3e70';
const movieApiKey = '773612ee';

const weatherForm = document.getElementById('weatherForm');
const movieForm = document.getElementById('movieForm');
const weatherResult = document.getElementById('weatherResult');
const movieResult = document.getElementById('movieResult');

weatherForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    await searchWeather();
});

movieForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    await searchMovies();
});

const showMessage = (container, message, type = 'info') => {
    container.innerHTML = `
        <div class="message ${type}">
            ${message}
        </div>
    `;
};

const searchWeather = async () => {
    const city = document.getElementById('city').value.trim();

    if (!city) {
        showMessage(weatherResult, 'Please enter a city name.', 'warning');
        return;
    }

    showMessage(weatherResult, 'Loading weather data...', 'info');

    try {
        const data = await fetchJson(
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${weatherApiKey}&units=metric`
        );
        renderWeather(data);
    } catch (error) {
        showMessage(weatherResult, error.message, 'error');
    }
};

const renderWeather = (data) => {
    const {
        name,
        sys: { country },
        main: { temp, humidity },
        weather,
        wind: { speed },
        dt,
    } = data;
    const [{ description, icon }] = weather;
    const updateTime = new Date(dt * 1000).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
    });

    weatherResult.innerHTML = `
        <div class="weather-summary">
            <img src="https://openweathermap.org/img/wn/${icon}@4x.png" alt="${description}" />
            <div>
                <h3>${name}, ${country}</h3>
                <p>${description.replace(/\b\w/g, (char) => char.toUpperCase())}</p>
                <div class="weather-detail-grid">
                    <span>Temperature: <strong>${Math.round(temp)}°C</strong></span>
                    <span>Wind: <strong>${speed} m/s</strong></span>
                    <span>Humidity: <strong>${humidity}%</strong></span>
                    <span>Updated: <strong>${updateTime}</strong></span>
                </div>
            </div>
        </div>
    `;
};

const searchMovies = async () => {
    const query = document.getElementById('movie').value.trim();

    if (!query) {
        showMessage(movieResult, 'Please enter a movie title.', 'warning');
        return;
    }

    showMessage(movieResult, 'Searching for movies...', 'info');

    try {
        const data = await fetchJson(
            `https://www.omdbapi.com/?apikey=${movieApiKey}&s=${encodeURIComponent(query)}&type=movie`
        );

        if (data.Response === 'False') {
            throw new Error(data.Error || 'No movies found.');
        }

        renderMovieSearchResults(data.Search, query);
    } catch (error) {
        showMessage(movieResult, error.message, 'error');
    }
};

const renderMovieSearchResults = (movies, query) => {
    const movieTiles = movies
        .slice(0, 8)
        .map((movie) => {
            const poster = movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/220x330?text=No+Image';
            return `
                <button type="button" class="movie-tile" data-id="${movie.imdbID}">
                    <img src="${poster}" alt="${movie.Title}" />
                    <strong>${movie.Title}</strong>
                    <span>${movie.Year}</span>
                </button>
            `;
        })
        .join('');

    movieResult.innerHTML = `
        <div class="movie-detail">
            <p>Click a poster to view full movie details for <strong>${query}</strong>.</p>
        </div>
        <div class="movie-grid">
            ${movieTiles}
        </div>
    `;

    const tiles = movieResult.querySelectorAll('.movie-tile');
    tiles.forEach((tile) => {
        tile.addEventListener('click', () => {
            loadMovieDetails(tile.dataset.id);
        });
    });

    if (movies[0]) {
        loadMovieDetails(movies[0].imdbID);
    }
};

const loadMovieDetails = async (imdbID) => {
    const preview = movieResult.querySelector('.movie-detail');
    if (!preview) return;

    preview.innerHTML = '<p>Loading details...</p>';

    try {
        const movie = await fetchJson(
            `https://www.omdbapi.com/?apikey=${movieApiKey}&i=${encodeURIComponent(imdbID)}&plot=full`
        );

        if (movie.Response === 'False') {
            throw new Error(movie.Error || 'Unable to load movie details.');
        }

        const poster = movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/220x330?text=No+Image';
        preview.innerHTML = `
            <div class="detail-grid">
                <img src="${poster}" alt="${movie.Title}" />
                <div>
                    <h3>${movie.Title}</h3>
                    <p>${movie.Plot}</p>
                    <ul>
                        <li><span>Year</span><span>${movie.Year}</span></li>
                        <li><span>Rating</span><span>⭐ ${movie.imdbRating}</span></li>
                        <li><span>Genre</span><span>${movie.Genre}</span></li>
                        <li><span>Released</span><span>${movie.Released}</span></li>
                        <li><span>Director</span><span>${movie.Director}</span></li>
                        <li><span>Actors</span><span>${movie.Actors}</span></li>
                    </ul>
                </div>
            </div>
        `;
    } catch (error) {
        preview.innerHTML = `<div class="message error">${error.message}</div>`;
    }
};
