
import React from "react";
import './../styles/App.css';

const API_KEY = "99eb9fd1";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!query.trim()) {
      setMovies([]);
      setError("Invalid movie name. Please try again.");
      return;
    }

    try {
      const response = await fetch(
        `https://omdbapi.com{API_KEY}&s=${encodeURIComponent(
          query.trim()
        )}`
      );
      const data = await response.json();

      if (data.Response === "True") {
        setMovies(data.Search);
        setError("");
      } else {
        setMovies([]);
        setError("Invalid movie name. Please try again.");
      }
    } catch (err) {
      setMovies([]);
      setError("Invalid movie name. Please try again.");
    }
  };

  return (
    <div className="app-container">
      <h1>Movie Search</h1>

      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search for a movie..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {error && <p className="error">{error}</p>}

      <ul className="movie-list">
        {movies.map((movie) => (
          <li key={movie.imdbID} className="movie-card">
            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://placeholder.com"
              }
              alt={movie.Title}
            />
            <h3>
              {movie.Title} ({movie.Year})
            </h3>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
