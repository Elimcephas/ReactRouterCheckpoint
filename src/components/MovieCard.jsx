import { Link } from 'react-router-dom'

function MovieCard({ movie }) {
  return (
    <Link to={`/movies/${movie.id}`} className="movie-card-link">
      <article className="movie-card">
        <img
          className="movie-poster"
          src={movie.posterURL}
          alt={`${movie.title} poster`}
        />
        <div className="movie-details">
          <div className="movie-heading">
            <h3>{movie.title}</h3>
            <span className="movie-rating">{movie.rating.toFixed(1)} ⭐</span>
          </div>
          <p>{movie.description}</p>
        </div>
      </article>
    </Link>
  )
}

export default MovieCard
