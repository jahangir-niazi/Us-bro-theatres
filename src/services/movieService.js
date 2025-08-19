// TMDB API service
// You'll need to get a free API key from https://www.themoviedb.org/settings/api

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = '4e44d9029b1270a757cddc766a1bcb63';

export const movieService = {
  getPopularMovies: async (page = 1) => {
    try {
      const response = await fetch(
        `${TMDB_BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}&language=en-US`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch movies');
      }
      
      const data = await response.json();
      return data.results;
    } catch (error) {
      console.error('Error fetching popular movies:', error);
      throw error;
    }
  },

  // Fetch now playing movies
  getNowPlayingMovies: async (page = 1) => {
    try {
      const response = await fetch(
        `${TMDB_BASE_URL}/movie/now_playing?api_key=${API_KEY}&page=${page}&language=en-US`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch now playing movies');
      }
      
      const data = await response.json();
      return data.results;
    } catch (error) {
      console.error('Error fetching now playing movies:', error);
      throw error;
    }
  },

  // Fetch upcoming movies
  getUpcomingMovies: async (page = 1) => {
    try {
      const response = await fetch(
        `${TMDB_BASE_URL}/movie/upcoming?api_key=${API_KEY}&page=${page}&language=en-US`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch upcoming movies');
      }
      
      const data = await response.json();
      return data.results;
    } catch (error) {
      console.error('Error fetching upcoming movies:', error);
      throw error;
    }
  },

  // Search movies
  searchMovies: async (query, page = 1) => {
    try {
      const response = await fetch(
        `${TMDB_BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${page}&language=en-US`
      );
      
      if (!response.ok) {
        throw new Error('Failed to search movies');
      }
      
      const data = await response.json();
      return data.results;
    } catch (error) {
      console.error('Error searching movies:', error);
      throw error;
    }
  }
};
