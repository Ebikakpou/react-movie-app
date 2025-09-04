import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

// Main App component that holds the router and all pages.
// All components are defined within this single file to adhere to the project requirements.
export default function App() {
  return (
    // BrowserRouter enables client-side routing for the application.
    <BrowserRouter>
      <div className="bg-container">
        {/* The Routes component is a container for all our Route definitions. */}
        <Routes>
          {/* Main search page route. Renders the SearchPage component. */}
          <Route path="/" element={<SearchPage />} />
          
          {/* Movie detail page route. The ":id" is a dynamic parameter. */}
          <Route path="/movie/:id" element={<MovieDetailPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

// -----------------------------------------------------------------------------
// SearchPage Component
// -----------------------------------------------------------------------------
function SearchPage() {
  // Replace this with your actual TMDb API key.
  // You can get one for free at https://www.themoviedb.org/documentation/api
  const TMDB_API_KEY = '9411c38c4ad134fefr241e60993c8'; 

  const [searchTerm, setSearchTerm] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // useEffect hook to fetch popular movies when the component first mounts.
  useEffect(() => {
    const fetchPopularMovies = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`https://api.themoviedb.org/3/movie/popular?api_key=${TMDB_API_KEY}`);
        setMovies(response.data.results);
      } catch (err) {
        setError("Failed to fetch movies. Please check your API key.");
        console.error("API Fetch Error:", err);
      }
      setLoading(false);
    };

    fetchPopularMovies();
  }, []); // Empty dependency array means this runs only once on initial render.

  // Function to handle the movie search.
  const handleSearch = async (e) => {
    e.preventDefault(); // Prevent page reload
    if (!searchTerm.trim()) {
      return;
    }
    
    setLoading(true);
    setError(null);
    try {
      // Use axios to make the API call.
      const response = await axios.get(`https://api.themoviedb.org/3/search/movie?api_key=${TMDB_API_KEY}&query=${searchTerm}`);
      setMovies(response.data.results);
    } catch (err) {
      setError("Failed to perform search. Please check your API key.");
      console.error("Search Error:", err);
    }
    setLoading(false);
  };
  
  return (
    <>
      <style>
        {`
          .bg-container {
            background-color: #1a202c; /* bg-gray-900 */
            color: white;
            min-height: 100vh;
            font-family: sans-serif;
          }
          .container {
            width: 100%;
            margin-left: auto;
            margin-right: auto;
            padding: 1rem; /* p-4 */
          }
          @media (min-width: 768px) {
            .container {
              padding: 2rem; /* md:p-8 */
            }
          }
          .header {
            font-size: 2.25rem; /* text-4xl */
            font-weight: bold;
            text-align: center;
            margin-bottom: 2rem; /* mb-8 */
          }
          .search-form {
            display: flex;
            justify-content: center;
            margin-bottom: 2rem; /* mb-8 */
          }
          .search-input {
            width: 100%;
            max-width: 32rem; /* max-w-lg */
            padding: 0.75rem; /* p-3 */
            border-top-left-radius: 0.5rem; /* rounded-l-lg */
            border-bottom-left-radius: 0.5rem;
            border-width: 2px; /* border-2 */
            border-color: #2d3748; /* border-gray-700 */
            background-color: #2d3748; /* bg-gray-800 */
            color: white;
            outline: none;
          }
          .search-input:focus {
            border-color: #3b82f6; /* focus:border-blue-500 */
          }
          .search-button {
            padding: 0.75rem; /* p-3 */
            background-color: #2563eb; /* bg-blue-600 */
            border-top-right-radius: 0.5rem; /* rounded-r-lg */
            border-bottom-right-radius: 0.5rem;
            font-weight: 600; /* font-semibold */
            transition-property: background-color; /* transition */
            transition-duration: 300ms; /* duration-300 */
          }
          .search-button:hover {
            background-color: #1d4ed8; /* hover:bg-blue-700 */
          }
          .loading-text {
            text-align: center;
            color: #a0aec0; /* text-gray-400 */
          }
          .error-text {
            text-align: center;
            color: #ef4444; /* text-red-500 */
          }
          .movie-grid {
            display: grid;
            grid-template-columns: repeat(1, minmax(0, 1fr)); /* grid-cols-1 */
            gap: 1.5rem; /* gap-6 */
          }
          @media (min-width: 640px) {
            .movie-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr)); /* sm:grid-cols-2 */
            }
          }
          @media (min-width: 768px) {
            .movie-grid {
              grid-template-columns: repeat(3, minmax(0, 1fr)); /* md:grid-cols-3 */
            }
          }
          @media (min-width: 1024px) {
            .movie-grid {
              grid-template-columns: repeat(4, minmax(0, 1fr)); /* lg:grid-cols-4 */
            }
          }
          .movie-card {
            background-color: #2d3748; /* bg-gray-800 */
            border-radius: 0.75rem; /* rounded-xl */
            overflow: hidden;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); /* shadow-lg */
            transition-property: transform; /* transition-transform */
            transform-origin: center;
            transition-duration: 300ms; /* duration-300 */
          }
          .movie-card:hover {
            transform: scale(1.05);
          }
          .movie-image {
            width: 100%;
            height: auto;
            object-fit: cover;
          }
          .movie-content {
            padding: 1rem; /* p-4 */
          }
          .movie-title {
            font-size: 1.25rem; /* text-xl */
            font-weight: 600; /* font-semibold */
          }
          .movie-release-date {
            color: #a0aec0; /* text-gray-400 */
            font-size: 0.875rem; /* text-sm */
            margin-top: 0.25rem; /* mt-1 */
          }
          .back-button {
            margin-bottom: 1.5rem; /* mb-6 */
            padding: 0.5rem; /* p-2 */
            background-color: #4a5568; /* bg-gray-700 */
            border-radius: 0.5rem; /* rounded-lg */
            transition-property: background-color; /* transition */
            transition-duration: 300ms;
          }
          .back-button:hover {
            background-color: #718096; /* hover:bg-gray-600 */
          }
          .details-card {
            background-color: #2d3748; /* bg-gray-800 */
            border-radius: 0.75rem; /* rounded-xl */
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); /* shadow-lg */
            padding: 1.5rem; /* p-6 */
            display: flex;
            flex-direction: column;
          }
          @media (min-width: 768px) {
            .details-card {
              flex-direction: row;
            }
            .details-image-container {
              flex-shrink: 0;
              width: 33.333333%; /* md:w-1/3 */
            }
          }
          .details-image {
            border-radius: 0.5rem; /* rounded-lg */
            width: 100%;
            height: auto;
            object-fit: cover;
          }
          .details-content {
            margin-top: 1rem; /* mt-4 */
          }
          @media (min-width: 768px) {
            .details-content {
              margin-left: 1.5rem; /* md:ml-6 */
              margin-top: 0; /* md:mt-0 */
            }
          }
          .details-title {
            font-size: 1.875rem; /* text-3xl */
            font-weight: bold;
            margin-bottom: 0.5rem; /* mb-2 */
          }
          .details-tagline {
            color: #a0aec0; /* text-gray-400 */
            margin-bottom: 1rem; /* mb-4 */
          }
          .details-overview {
            font-size: 1.125rem; /* text-lg */
            margin-bottom: 1rem; /* mb-4 */
          }
          .details-label {
            font-weight: 600; /* font-semibold */
          }
          .details-info {
            font-size: 0.875rem; /* text-sm */
          }
        `}
      </style>
      <div className="container">
        <h1 className="header">Movie Search App</h1>
        
        {/* Search form - a controlled component */}
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            className="search-input"
            placeholder="Search for a movie..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            type="submit"
            className="search-button"
          >
            Search
          </button>
        </form>

        {/* Conditional rendering based on state */}
        {loading && <p className="loading-text">Loading movies...</p>}
        {error && <p className="error-text">{error}</p>}
        
        {movies.length > 0 ? (
          <div className="movie-grid">
            {movies.map(movie => (
              <div key={movie.id} className="movie-card">
                {/* Link component for navigation */}
                <Link to={`/movie/${movie.id}`}>
                  <img
                    src={movie.poster_path ? `https://image.tmdb.org/t/p/w500/${movie.poster_path}` : 'https://placehold.co/500x750/333333/FFFFFF?text=No+Image'}
                    alt={movie.title}
                    className="movie-image"
                  />
                  <div className="movie-content">
                    <h2 className="movie-title">{movie.title}</h2>
                    <p className="movie-release-date">{movie.release_date ? movie.release_date.substring(0, 4) : 'N/A'}</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        ) : (
          !loading && !error && <p className="loading-text">No movies found. Try searching for something else!</p>
        )}
      </div>
    </>
  );
}

// -----------------------------------------------------------------------------
// MovieDetailPage Component
// -----------------------------------------------------------------------------
function MovieDetailPage() {
  const { id } = useParams(); // useParams hook to get the movie ID from the URL.
  const navigate = useNavigate(); // useNavigate hook for programmatic navigation.
  
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Replace with your actual TMDb API key.
  const TMDB_API_KEY = 'YOUR_TMDB_API_KEY'; 

  // useEffect hook to fetch a single movie's details.
  useEffect(() => {
    const fetchMovie = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`https://api.themoviedb.org/3/movie/${id}?api_key=${TMDB_API_KEY}`);
        setMovie(response.data);
      } catch (err) {
        setError("Failed to fetch movie details. Please check your API key.");
        console.error("API Fetch Error:", err);
      }
      setLoading(false);
    };

    fetchMovie();
  }, [id]); // This effect re-runs whenever the 'id' parameter in the URL changes.

  if (loading) {
    return <p className="loading-text">Loading movie details...</p>;
  }

  if (error) {
    return <p className="error-text">{error}</p>;
  }
  
  if (!movie) {
    return <p className="loading-text">Movie not found.</p>;
  }

  return (
    <div className="container">
      <button 
        onClick={() => navigate('/')} 
        className="back-button"
      >
        &larr; Back to Search
      </button>

      <div className="details-card">
        <div className="details-image-container">
          <img
            src={movie.poster_path ? `https://image.tmdb.org/t/p/w500/${movie.poster_path}` : 'https://placehold.co/500x750/333333/FFFFFF?text=No+Image'}
            alt={movie.title}
            className="details-image"
          />
        </div>
        <div className="details-content">
          <h1 className="details-title">{movie.title}</h1>
          <p className="details-tagline">{movie.tagline}</p>
          <p className="details-overview">{movie.overview}</p>
          <p className="details-info">
            <span className="details-label">Release Date:</span> {movie.release_date}
          </p>
          <p className="details-info">
            <span className="details-label">Rating:</span> {movie.vote_average.toFixed(1)} / 10
          </p>
        </div>
      </div>
    </div>
  );
}
