import React, { useState } from "react";
import Movies from "./Movies";
import Cards from "./Cards";

function MoviesList() {
  const [search, setSearch] = useState("");

  const filteredMovies = Movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      
      <div className="search-box">
        <input
          type="text"
          placeholder=" Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      
      <div className="container">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => (
            <Cards
              key={movie.id}
              title={movie.title}
              poster={movie.poster}
              rating={movie.rating}
              year={movie.year}
              genre={movie.genre}
              director={movie.director}
              runtime={movie.runtime}
            />
          ))
        ) : (
          <h2 className="no-result"> No movies found</h2>
        )}
      </div>
    </>
  );
}

export default MoviesList;
