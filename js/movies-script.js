"use strict";

const movies = [
  {
    id: 1,
    title: "Inception",
    genre: "science-fiction",
    year: 2010,
    duration: "2.28",
    img: "img/inception.webp",
    url: "https://www.imdb.com/title/tt1375666/",
  },
  {
    id: 2,
    title: "The Dark Knight",
    genre: "action",
    year: 2008,
    duration: "2.32",
    img: "img/the-dark-knight.webp",
    url: "https://www.imdb.com/title/tt0468569/",
  },
  {
    id: 3,
    title: "Forrest Gump",
    genre: "drama",
    year: 1994,
    duration: "2.22",
    img: "img/forrest-gump.webp",
    url: "https://www.imdb.com/title/tt0109830/",
  },
  {
    id: 4,
    title: "Superbad",
    genre: "comedy",
    year: 2007,
    duration: "1.53",
    img: "img/superbad.webp",
    url: "https://www.imdb.com/title/tt0829482/",
  },
  {
    id: 5,
    title: "It",
    genre: "horror",
    year: 2017,
    duration: "2.15",
    img: "img/it.webp",
    url: "https://www.imdb.com/title/tt1396484/",
  },
  {
    id: 6,
    title: "The Hangover",
    genre: "comedy",
    year: 2009,
    duration: "1.4",
    img: "img/the-hangover.webp",
    url: "https://www.imdb.com/title/tt1119646/",
  },
  {
    id: 7,
    title: "The Conjuring",
    genre: "horror",
    year: 2013,
    duration: "1.52",
    img: "img/the-conjuring.webp",
    url: "https://www.imdb.com/title/tt1457767/",
  },
  {
    id: 8,
    title: "Interstellar",
    genre: "science-fiction",
    year: 2014,
    duration: "2.55",
    img: "img/interstellar.jpg",
    url: "https://www.imdb.com/title/tt0816692/",
  },
  {
    id: 9,
    title: "The Matrix",
    genre: "science-fiction",
    year: 1999,
    duration: "3.02",
    img: "img/the-matrix.webp",
    url: "https://www.imdb.com/title/tt0133093/",
  },
  {
    id: 10,
    title: "Pulp Fiction",
    genre: "drama",
    year: 1994,
    duration: "1.39",
    img: "img/pulp-fiction.webp",
    url: "https://www.imdb.com/title/tt0110912/",
  },
];

/*
Her opretter jeg en variabel, som peger på HTML-elementet
med id'et "movies-container".
Det er inde i denne container, at filmene skal vises.
*/
const moviesContainer = document.querySelector("#movies-container");
// Henter de html, vi skal arbejde med og gemmer dem i nogle variabler
const selectedCategory = document.querySelector("#category-select");
const searchInput = document.querySelector("#gsearch");
const form = document.querySelector("form");

function filterMovies() {
  // Henter den valgte genre (kategori) fra dropdown
  const selectedValue = selectedCategory ? selectedCategory.value : "alle";

  // Henter søgeteksten fra søgefeltet og laver indholdet om til små bogstaver og fjerner mellemrum før og efter søgeteksten
  const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : "";

  // Vi starter med alle film fra listen (array "movies")
  let filteredMovies = movies;

  // Alle betyder alle genrer
  // Vi filtrer kun hvis brugeren har valgt noget andet end "Alle"
  if (selectedValue != "alle") {
    filteredMovies = filteredMovies.filter((item) => {
      return item.genre === selectedValue;
    });
  }

  if (searchTerm != "") {
    filteredMovies = filteredMovies.filter((item) => {
      return item.title.toLowerCase().includes(searchTerm);
    });
  }

  displayMovies(filteredMovies);
}

if (selectedCategory) {
  // Sætter en addEventListener på variablen selectedCategory (dropdown menu) som lytter på om værdien ændrer sig
  selectedCategory.addEventListener("change", filterMovies);
}

if (searchInput) {
  // Sætter en addEventListener på variablen searchInput (søgefelt) som lytter på når der sker ændringer i søgefeltet
  searchInput.addEventListener("input", filterMovies);
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    filterMovies();
  });
}

let favoriteIds = JSON.parse(localStorage.getItem("favoriteMovies")) || [];

function isFavorite(id) {
  return favoriteIds.includes(id);
}

function displayMovies(movieList) {
  const html = movieList
    .map((item) => {
      let star;

      if (isFavorite(item.id)) {
        star = "★";
      } else {
        star = "☆";
      }

      return `
        <article>
            <button class="favorite-btn" data-id="${item.id}" aria-label="Vælg favorit">
                ${star}
            </button>
            <img src="${item.img}" alt="${item.title}" />
            <h2>${item.title}</h2>
            <h3><span id="genre">Genre: </span> ${item.genre}</h3>
            <h3><span id="year">År: </span> ${item.year}</h3>
            <h3><span id="duration">Varighed: </span> ${item.duration}</h3>
            <a href="${item.url}" target="_blank">Se på IMDb</a>
        </article>
        `;
    })
    .join("");

  moviesContainer.innerHTML = html;

  const favoriteButtons = document.querySelectorAll(".favorite-btn");

  favoriteButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const movieId = Number(button.dataset.id);
      toggleFavorite(movieId);
    });
  });
}

function toggleFavorite(id) {
  if (favoriteIds.includes(id)) {
    favoriteIds = favoriteIds.filter((favoriteId) => {
      return favoriteId !== id;
    });
  } else {
    favoriteIds.push(id);
  }

  localStorage.setItem("favoriteMovies", JSON.stringify(favoriteIds));

  filterMovies();
}

displayMovies(movies);
