# AdogoMoviez

AdogoMoviez is a simple movie search web application that allows users to search for movies and view important movie information such as the title, release year, IMDb rating, poster, and plot.

The application also allows users to save movies to a personal favorites list using the browser's Local Storage.

## Features

* Search for movies by title
* Display movie posters
* Display movie title and release year
* Display IMDb rating
* Display movie plot
* Loading message while searching
* Error message when a movie cannot be found
* Save movies to Favorites
* Remove movies from Favorites
* Favorites remain saved after refreshing the page
* Responsive design for different screen sizes

## Technologies Used

* **HTML5** — Provides the structure of the application
* **CSS3** — Handles the styling, layout, and responsive design
* **JavaScript** — Controls the application logic and user interactions
* **OMDb API** — Provides movie information
* **Fetch API** — Sends requests to the OMDb API
* **Async/Await** — Handles asynchronous API requests
* **JSON** — Processes data received from the API
* **Local Storage** — Saves favorite movies in the user's browser

## Project Structure

```text
adogomoviez/
│
├── index.html
│
├── css/
│   └── style.css
│
└── js/
    └── script.js
```

## How It Works

1. The user enters a movie title in the search box.
2. JavaScript receives the search request.
3. The application sends a request to the OMDb API using the Fetch API.
4. The returned JSON data is processed.
5. The movie information is displayed on the page.
6. The user can add the movie to Favorites.
7. Favorite movies are stored using Local Storage.
8. Saved favorites are loaded again when the page is opened.

## API

AdogoMoviez uses the **OMDb API** to retrieve movie information.

The API request follows this general format:

```text
https://www.omdbapi.com/?t=MOVIE_NAME&apikey=YOUR_API_KEY
```

The API key should not be publicly exposed in a production application or public repository.

## Running the Project

1. Download or clone the repository.
2. Open the project folder.
3. Add a valid OMDb API key where required.
4. Open `index.html` in a web browser.
5. Enter a movie title and click **Search**.

## Favorites

AdogoMoviez uses the browser's Local Storage to save favorite movies.

This means that favorites are stored locally in the user's browser and do not require a separate database.

## Responsive Design

The application includes a responsive layout so that the interface can adapt to smaller screens such as mobile phones and tablets.

## Project Purpose

This project was created as a practical frontend development project to demonstrate the use of HTML, CSS, JavaScript, APIs, asynchronous programming, DOM manipulation, and browser storage.

## Author

**Adogo Augustine**
