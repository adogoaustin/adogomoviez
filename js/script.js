// AdogoMoviez Movie Search App

const API_KEY = `524d5c62`;
const FAVORITES_KEY = "adogoMoviezFavorites";

// Get HTML elements

const searchForm = document.getElementById("searchForm");
const movieInput = document.getElementById("movieInput");
const movieContainer = document.getElementById("movieContainer");
const moviePoster = document.getElementById("moviePoster");
const movieTitle = document.getElementById("movieTitle");
const movieYear = document.getElementById("movieYear");
const movieRating = document.getElementById("movieRating");
const moviePlot = document.getElementById("moviePlot");
const loadingSpinner = document.getElementById("loadingSpinner");
const errorMessage = document.getElementById("errorMessage");
const favoriteButton = document.getElementById("favoriteButton");
const favoritesContainer = document.getElementById("favoritesContainer");

let currentMovie = null;

// Search for a movie

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const movieName = movieInput.value.trim();

  if (movieName === "") {
    showError("Please enter a movie title.");
    return;
  }

  searchMovie(movieName);
});

// Get movie from OMDb

async function searchMovie(movieName) {
  showLoading();
  clearError();

  try {
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&t=${encodeURIComponent(movieName)}`,
    );

    const movie = await response.json();

    hideLoading();

    if (movie.Response === "False") {
      movieContainer.style.display = "none";
      showError("Movie not found.");
      return;
    }

    currentMovie = movie;
    showMovie(movie);
  } catch (error) {
    hideLoading();
    showError("Something went wrong. Please try again.");
  }
}

// Display movie details

function showMovie(movie) {
  movieContainer.style.display = "flex";

  moviePoster.src = movie.Poster;
  moviePoster.alt = movie.Title;

  movieTitle.textContent = movie.Title;
  movieYear.textContent = movie.Year;
  movieRating.textContent = movie.imdbRating + "/10";
  moviePlot.textContent = movie.Plot;

  updateFavoriteButton();
}
// Loading controls

function showLoading() {
  loadingSpinner.classList.remove("hidden");
}

function hideLoading() {
  loadingSpinner.classList.add("hidden");
}

// Error controls

function showError(message) {
  errorMessage.textContent = message;
}

function clearError() {
  errorMessage.textContent = "";
}

// Favorite button

favoriteButton.addEventListener("click", function () {
  if (currentMovie === null) {
    return;
  }

  let favorites = getFavorites();

  const alreadySaved = favorites.some(function (movie) {
    return movie.imdbID === currentMovie.imdbID;
  });

  if (alreadySaved) {
    favorites = favorites.filter(function (movie) {
      return movie.imdbID !== currentMovie.imdbID;
    });
  } else {
    favorites.push(currentMovie);
  }

  saveFavorites(favorites);
  updateFavoriteButton();
  showFavorites();
});

// Update favorite button

function updateFavoriteButton() {
  if (currentMovie === null) {
    return;
  }

  const favorites = getFavorites();

  const alreadySaved = favorites.some(function (movie) {
    return movie.imdbID === currentMovie.imdbID;
  });

  if (alreadySaved) {
    favoriteButton.textContent = "Remove from Favorites";
  } else {
    favoriteButton.textContent = "Add to Favorites";
  }
}

// Display favorite movies

function showFavorites() {
  const favorites = getFavorites();

  favoritesContainer.innerHTML = "";

  if (favorites.length === 0) {
    favoritesContainer.innerHTML = `
            <p>No favorite movies saved yet.</p>
        `;
    return;
  }

  favorites.forEach(function (movie) {
    const card = document.createElement("div");

    card.classList.add("favorite-card");

    card.innerHTML = `
            <img src="${movie.Poster}" alt="${movie.Title}">
            <h3>${movie.Title}</h3>
            <p>${movie.Year}</p>
        `;

    card.addEventListener("click", function () {
      currentMovie = movie;
      showMovie(movie);

      movieContainer.scrollIntoView({
        behavior: "smooth",
      });
    });

    favoritesContainer.appendChild(card);
  });
}

// Get saved favorites

function getFavorites() {
  const savedMovies = localStorage.getItem(FAVORITES_KEY);

  if (savedMovies === null) {
    return [];
  }

  return JSON.parse(savedMovies);
}

// Save favorites

function saveFavorites(favorites) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

// Load favorites when page opens

window.addEventListener("DOMContentLoaded", function () {
  showFavorites();
});
