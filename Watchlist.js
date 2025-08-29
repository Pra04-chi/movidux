import React from "react";
import './styles.css';
import MovieCard from "./MovieCard";

function Watchlist({ movies, watchlist, toggleWatchlist }) {
  return (
    <div>
      <h2 className="title">Your Watchlist</h2>
      <div className="watchlist">
        {watchlist.length > 0 ? (
          watchlist.map((id) => {
            const movie = movies.find((movie) => movie.id === id);
            if (!movie) return null; // safety check
            return (
              <MovieCard
                key={id}
                movie={movie}
                toggleWatchlist={toggleWatchlist}
                isWatchlisted={true}
              />
            );
          })
        ) : (
          <p>No movies in your watchlist.</p>
        )}
      </div>
    </div>
  );
}

export default Watchlist;
