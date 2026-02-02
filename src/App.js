import React from "react";
import "./App.css";
import MoviesList from "./components/MoviesList";

function App() {
  return (
    <div>
      <h1 className="heading"> Movie Search App</h1>
      <MoviesList />
    </div>
  );
}

export default App;
