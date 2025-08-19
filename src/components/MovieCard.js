export default function MovieCard({ movie }) {
  const imageBaseUrl = "https://image.tmdb.org/t/p/w500";
  const genres = movie.genre_ids || [];
  // Example genre mapping (should be replaced with real genre names from TMDB if available)
  const genreMap = {
    28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy', 80: 'Crime', 99: 'Documentary',
    18: 'Drama', 10751: 'Family', 14: 'Fantasy', 36: 'History', 27: 'Horror', 10402: 'Music',
    9648: 'Mystery', 10749: 'Romance', 878: 'Sci-Fi', 10770: 'TV Movie', 53: 'Thriller',
    10752: 'War', 37: 'Western'
  };
  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3">
      <div className="streaming-movie-card position-relative h-100">
        <div className="streaming-movie-poster-wrapper">
          <img
            src={movie.poster_path ? `${imageBaseUrl}${movie.poster_path}` : '/pic2.jpg'}
            className="streaming-movie-poster w-100"
            alt={movie.title}
          />
          <div className="streaming-movie-play-overlay d-flex align-items-center justify-content-center">
            <span className="streaming-play-btn">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="24" cy="24" r="24" fill="rgba(0,0,0,0.5)"/>
                <polygon points="20,16 34,24 20,32" fill="#fff"/>
              </svg>
            </span>
          </div>
        </div>
        <div className="streaming-movie-info p-3">
          <h5 className="streaming-movie-title mb-1">{movie.title}</h5>
          <div className="d-flex align-items-center mb-2">
            <div className="streaming-movie-stars me-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className={
                  i < Math.round((movie.vote_average || 0) / 2)
                    ? 'star-filled' : 'star-empty'
                }>★</span>
              ))}
            </div>
            <span className="streaming-movie-rating ms-1">{movie.vote_average?.toFixed(1) ?? 'N/A'}</span>
          </div>
          <div className="mb-2">
            {genres.length > 0 ? genres.slice(0, 3).map((g) => (
              <span key={g} className="streaming-genre-tag me-1 mb-1">{genreMap[g] || 'Genre'}</span>
            )) : <span className="streaming-genre-tag">Unknown</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
