import { useState } from "react";
import "./App.css";
const App = () => {
  const [search, setSearch] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  async function searchMovie(e) {
    e.preventDefault();
    if (!search.trim()) {
      setError("Please enter a movie name");
      return;
    }
    let apikey = "b61d45cc";
    let url = `https://www.omdbapi.com/?apikey=${apikey}&s=${encodeURIComponent(search)}`;
    try {
      setLoading(true);
      setError("");
      setResult(null);
      const res = await fetch(url);
      const data = await res.json();
      if (data.Response === "False") {
        throw new Error(data.Error);
      }

      setResult(data.Search);
    }
    catch (err) {
      setError(err.message);
    }
    finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h1>Movie Search App</h1>

      <form onSubmit={searchMovie}>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Enter movie name..."
        />

        <button type="submit">Search</button>
      </form>

      {loading && <h2>Loading...</h2>}

      {error && <h3>{error}</h3>}

      <div className="movie-List">
        {result && result.map((val) => (
          <div className="movie" key={val.imdbID}>
            <img
              src={val.Poster !== "N/A" ? val.Poster : ""}
              alt={val.Title}
            />
            <h2>{val.Title}</h2>
            <p>{val.Year}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;