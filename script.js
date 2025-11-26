document.addEventListener("DOMContentLoaded", () => {
  const searchBar = document.getElementById("searchBar");
  const sortBar = document.getElementById("sortBar");
  const movieGrid = document.getElementById("movieGrid");

  const movies = [
    {
      id: "movie1",
      title: "Inception",
      rating: 9.0,
      year: 2010,
      director: "Christopher Nolan",
      description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
      poster: "download (3).jfif",
    },
    {
      id: "movie2",
      title: "Interstellar",
      rating: 8.6,
      year: 2014,
      director: "Christopher Nolan",
      description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
      poster: "interstellar.jfif",
    },
    {
      id: "movie3",
      title: "Avatar",
      rating: 7.9,
      year: 2009,
      director: "James Cameron",
      description: "A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following orders and protecting the world he feels is his home.",
      poster: "download (2).jfif",
    },
    {
      id: "movie4",
      title: "Spider-Man",
      rating: 8.2,
      year: 2002,
      director: "Sam Raimi",
      description: "When bitten by a genetically modified spider, a nerdy, shy, and awkward high school student gains spider-like abilities that he eventually must use to fight evil as a superhero after tragedy befalls his family.",
      poster: "download.jfif",
    },
    {
      id: "movie5",
      title: "Batman",
      rating: 9.1,
      year: 2022,
      director: "Matt Reeves",
      description: "When the Riddler, a sadistic serial killer, begins murdering key political figures in Gotham, Batman is forced to investigate the city's hidden corruption and question his family's involvement.",
      poster: "Batman.jpg",
    },
    {
      id: "movie6",
      title: "The Shawshank Redemption",
      rating: 9.3,
      year: 1994,
      director: "Frank Darabont",
      description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
      poster: "download (4).jfif",
    },
    {
      id: "movie7",
      title: "Pulp Fiction",
      rating: 8.9,
      year: 1994,
      director: "Quentin Tarantino",
      description: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
      poster: "download (5).jfif",
    },
    {
      id: "movie8",
      title: "The Dark Knight",
      rating: 9.0,
      year: 2008,
      director: "Christopher Nolan",
      description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
      poster: "images.jfif",
    },
  ];

  function displayMovies(movieList) {
    movieGrid.innerHTML = movieList
      .map(
        (movie) => `
          <div class="movieCard" id="${movie.id}">
            <div class="movieCard-inner">
              <div class="movieCard-front">
                <img src="${movie.poster}" class="poster" alt="${movie.title} Poster" />
                <div class="movieTitle">${movie.title}</div>
                <div class="rating">⭐ ${movie.rating}</div>
              </div>
              <div class="movieCard-back">
                <h3 class="movieTitle-back">${movie.title}</h3>
                <p class="movie-detail"><strong>Year:</strong> ${movie.year}</p>
                <p class="movie-detail"><strong>Director:</strong> ${movie.director}</p>
                <p class="movie-description">${movie.description}</p>
              </div>
            </div>
          </div>
        `
      )
      .join("");
  }

  function updateDisplay() {
    const searchString = searchBar.value.toLowerCase();
    const sortOrder = sortBar.value;

    // 1. Filter movies based on search
    let processedMovies = movies.filter((movie) =>
      movie.title.toLowerCase().includes(searchString)
    );

    // 2. Sort the filtered movies
    if (sortOrder === "high-to-low") {
      processedMovies.sort((a, b) => b.rating - a.rating);
    } else if (sortOrder === "low-to-high") {
      processedMovies.sort((a, b) => a.rating - b.rating);
    }

    displayMovies(processedMovies);
  }

  // Event Listeners
  searchBar.addEventListener("keyup", updateDisplay);
  sortBar.addEventListener("change", updateDisplay);

  // Initial display
  updateDisplay();
});