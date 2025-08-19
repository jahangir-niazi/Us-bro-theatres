import MovieCard from './MovieCard';

export default function MovieGrid({ movies }) {
  return (
    <div className="row g-4 streaming-movie-grid">
      {movies && movies.length > 0 ? (
        movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)
      ) : (
        <div className="text-center w-100 py-5">No movies found.</div>
      )}
    </div>
  );
}
