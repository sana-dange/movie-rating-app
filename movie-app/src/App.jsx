import React, { useState } from "react";
import "./App.css";

const movies = [
  { id: 1, title: "Inception", year: 2010 },
  { id: 2, title: "Interstellar", year: 2014 },
  { id: 3, title: "Avengers: Endgame", year: 2019 },
  { id: 4, title: "The Dark Knight", year: 2008 },
];

function App() {
  const [ratings, setRatings] = useState({});
  const [search, setSearch] = useState("");

  const handleRating = (id, value) => {
    setRatings((prev) => ({ ...prev, [id]: value }));
  };

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );
 return (
    <div className="app">
      <h1>🎬 Movie Rating App</h1>

      <input
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />

      <div className="grid">
        {filteredMovies.map((movie) => (
          <div className="card" key={movie.id}>
            <h2>{movie.title}</h2>
            <p>{movie.year}</p>
 <div className="stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  onClick={() => handleRating(movie.id, star)}
                  className={
                    ratings[movie.id] >= star ? "star active" : "star"
                  }
                >
                  ★
                </span>
              ))}
            </div>

            <p className="rating">
              Rating: {ratings[movie.id] || "Not rated"}
            </p>
          </div>
        ))}
      </div>
         </div>
  );
}

export default App;
