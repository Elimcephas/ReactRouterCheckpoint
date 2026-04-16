import MovieCard from './MovieCard.jsx'

function MovieList({ movies }) {
  if (!movies.length) {
    return <p className="empty-state">No movies match the current filters.</p>
  }

  return (
    <section className="movie-list">
      {movies.map((movie) => (
        <MovieCard key={`${movie.title}-${movie.rating}-${movie.posterURL}`} movie={movie} />
      ))}
    </section>
  )
}

export default MovieList
