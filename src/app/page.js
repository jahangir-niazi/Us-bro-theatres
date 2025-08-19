
'use client';
import { useEffect, useReducer } from 'react';
import MovieGrid from '../components/MovieGrid';
import { movieService } from '../services/movieService';


const initialState = {
  movies: [],
  loading: true,
  error: null,
  activeTab: 'popular',
  cache: {
    popular: null,
    'now-playing': null,
    upcoming: null,
  },
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_TAB':
      return { ...state, activeTab: action.tab, error: null };
    case 'FETCH_START':
      return { ...state, loading: true, error: null };
    case 'FETCH_SUCCESS':
      return {
        ...state,
        loading: false,
        movies: action.movies,
        cache: { ...state.cache, [action.tab]: action.movies },
      };
    case 'FETCH_ERROR':
      return { ...state, loading: false, error: action.error };
    default:
      return state;
  }
}

export default function Home() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { movies, loading, error, activeTab, cache } = state;

  useEffect(() => {
    let ignore = false;
    const fetchMovies = async () => {
      if (cache[activeTab]) {
        dispatch({ type: 'FETCH_SUCCESS', movies: cache[activeTab], tab: activeTab });
        return;
      }
      dispatch({ type: 'FETCH_START' });
      try {
        let movieData;
        switch (activeTab) {
          case 'now-playing':
            movieData = await movieService.getNowPlayingMovies();
            break;
          case 'upcoming':
            movieData = await movieService.getUpcomingMovies();
            break;
          default:
            movieData = await movieService.getPopularMovies();
        }
        if (!ignore) {
          dispatch({ type: 'FETCH_SUCCESS', movies: movieData, tab: activeTab });
        }
      } catch (err) {
        if (!ignore) {
          dispatch({ type: 'FETCH_ERROR', error: 'Failed to load movies. Please try again later.' });
        }
        console.error('Error fetching movies:', err);
      }
    };
    fetchMovies();
    return () => { ignore = true; };
  }, [activeTab, cache]);

  return (
    <div className="streaming-bg min-vh-100">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg streaming-navbar px-4 py-3">
        <div className="container-fluid align-items-center">
          <a className="navbar-brand streaming-logo fw-bold streaming-logo-big" href="#">US BRO THEATRES</a>
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-3">
            <li className="nav-item"><a className="nav-link nav-link-main" href="#">Home</a></li>
            <li className="nav-item"><a className="nav-link nav-link-main" href="#">Movies</a></li>
            <li className="nav-item"><a className="nav-link nav-link-main" href="#">TV Shows</a></li>
            <li className="nav-item"><a className="nav-link nav-link-main" href="#">My List</a></li>
          </ul>
          <div className="d-flex align-items-center gap-3">
            <input className="form-control streaming-search" type="search" placeholder="Search" aria-label="Search" />
            <span className="streaming-profile rounded-circle d-flex align-items-center justify-content-center">
              <i className="bi bi-person" style={{ fontSize: '1.5rem' }}></i>
            </span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="streaming-hero position-relative d-flex align-items-center justify-content-center">
        <div className="streaming-hero-bg streaming-hero-bg-pic2"></div>
        <div className="streaming-hero-content text-center position-absolute w-100">
          <h1 className="display-2 fw-bold streaming-hero-title">Unlimited Movies, TV Shows & More</h1>
          <p className="lead streaming-hero-subtitle">Watch anywhere. Cancel anytime.</p>
          <button className="btn streaming-cta-btn btn-lg mt-3">Start Watching</button>
        </div>
      </section>

      {/* Tab Bar */}
      <div className="container mt-5">
        <div className="streaming-tab-bar d-flex justify-content-center gap-3 mb-4">
          <button
            className={`streaming-tab-btn${activeTab === 'popular' ? ' active' : ''}`}
            onClick={() => dispatch({ type: 'SET_TAB', tab: 'popular' })}
          >
            Popular
          </button>
          <button
            className={`streaming-tab-btn${activeTab === 'now-playing' ? ' active' : ''}`}
            onClick={() => dispatch({ type: 'SET_TAB', tab: 'now-playing' })}
          >
            Now Playing
          </button>
          <button
            className={`streaming-tab-btn${activeTab === 'upcoming' ? ' active' : ''}`}
            onClick={() => dispatch({ type: 'SET_TAB', tab: 'upcoming' })}
          >
            Coming Soon
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="container mt-4">
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        </div>
      )}

      {/* Movie Grid or Loading */}
      <div className="container">
        {loading ? (
          <div className="d-flex justify-content-center my-5">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading movies...</span>
            </div>
          </div>
        ) : (
          <MovieGrid movies={movies} />
        )}
      </div>

      {/* Footer */}
      <footer className="streaming-footer bg-dark text-white py-4 mt-5">
        <div className="container text-center">
          <p>&copy; 2025 Netflix Theatre. Made with Next.js and TMDB API</p>
        </div>
      </footer>
    </div>
  );
}
