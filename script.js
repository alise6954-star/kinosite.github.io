const movies = [
    { rank: 1, title: "The Shawshank Redemption", year: 1994, rating: 9.3, poster: "https://m.media-amazon.com/images/M/MV5BMDFkYTc0MGEtZmNhMC00ZDIzLWFmNTEtODM1ZmRlYWMwMWFmXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg", id: "tt0111161" },
    { rank: 2, title: "The Godfather", year: 1972, rating: 9.2, poster: "https://media-amazon.com", id: "tt0068646" },
    
];

function displayMovies(movies) {
    const container = document.getElementById('movieContainer');
    
    movies.forEach(movie => {
        const movieCard = document.createElement('a');
        movieCard.href = `https://imdb.com{movie.id}`; 
        movieCard.target = "_blank"; 
        movieCard.className = 'movie-card';

        movieCard.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title}">
            <div class="movie-title">#${movie.rank} ${movie.title}</div>
            <div class="movie-info">${movie.year} | ⭐ ${movie.rating}</div>
        `;
        
        container.appendChild(movieCard);
    });
}

displayMovies(movies);