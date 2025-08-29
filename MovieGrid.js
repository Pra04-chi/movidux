import React, { useState } from "react";
import './styles.css';
import MovieCard from "./MovieCard";

export default function MovieGrid({ movies, watchlist, toggleWatchlist }) {
  const [searchmovie, setSearch] = useState("");
  const [genre, setGenre] = useState("All Genre");
  const [rating, setRating] = useState("All Rating");

  const handlesearch = (e) => setSearch(e.target.value);
  const handleGenre = (e) => setGenre(e.target.value);
  const handleRating = (e) => setRating(e.target.value);

  // Filtering Logic
  const filteredMovies = movies.filter(movie => {
    const matchesSearch = movie.title.toLowerCase().includes(searchmovie.toLowerCase());
    const matchesGenre =
      genre === "All Genre" || movie.genre.toLowerCase() === genre.toLowerCase();

    const matchesRating = (() => {
      switch (rating) {
        case "All Rating":
          return true;
        case "Good":
          return movie.rating >= 8;
        case "Ok":
          return movie.rating >= 5 && movie.rating < 8;
        case "Poor":
          return movie.rating < 5;
        default:
          return true;
      }
    })();

    return matchesSearch && matchesGenre && matchesRating;
  });

  return (
    <div>
      {/* Search Bar */}
      <input
        className="search-input"
        type="text"
        placeholder="Search movie name"
        value={searchmovie}
        onChange={handlesearch}
      />

      {/* Filter Section */}
      <div className="filter-bar">
        {/* Genre Filter */}
        <div className="filter-slot">
          <label>GENRE</label>
          <select
            className="filter-dropdown"
            value={genre}
            onChange={handleGenre}
          >
            <option>All Genre</option>
            <option>Horror</option>
            <option>Fantasy</option>
            <option>Action</option>
            <option>Drama</option>
          </select>
        </div>

        {/* Rating Filter */}
        <div className="filter-slot">
          <label>Rating</label>
          <select
            className="filter-dropdown"
            value={rating}
            onChange={handleRating}
          >
            <option>All Rating</option>
            <option>Good</option>
            <option>Ok</option>
            <option>Poor</option>
          </select>
        </div>
      </div>

      {/* Movies Grid */}
      <div className="movies-grid">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              toggleWatchlist={toggleWatchlist}
              isWatchlisted={watchlist.includes(movie.id)}
            />
          ))
        ) : (
          <p>No movies found</p>
        )}
      </div>
    </div>
  );
}
