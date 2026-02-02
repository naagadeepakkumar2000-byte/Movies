import React from "react";

function Cards({ title, poster, rating, year, genre, director, runtime }) {
  return (
    <div className="card">
      <img src={poster} alt={title} className="image" />

      <h3>{title}</h3>
      <p> {rating}/10</p>
      <p> {year}</p>
      <p> {director}</p>
      <p> {runtime}</p>
      <p> {genre.join(", ")}</p>
    </div>
  );
}

export default Cards;
