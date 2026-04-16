import { Link, useParams } from 'react-router-dom'

function MovieDetails({ movies }) {
  const { id } = useParams()
  const movie = movies.find((item) => String(item.id) === id)

  if (!movie) {
    return (
      <main className="app-shell">
        <section className="panel panel-movies">
          <h2>Movie not found</h2>
          <p>We could not locate that film. Please return to the home page.</p>
          <Link to="/" className="button-link">
            Back to home
          </Link>
        </section>
      </main>
    )
  }

  return (
    <main className="details-shell">
      <section className="panel details-panel">
        <div className="details-header">
          <div>
            <h1>{movie.title}</h1>
            <p>{movie.description}</p>
            <p className="detail-rating">Rating: {movie.rating.toFixed(1)} / 5</p>
          </div>
          <Link to="/" className="button-link">
            Back to home
          </Link>
        </div>

        <div className="trailer-frame">
          <iframe
            src={movie.trailerURL}
            title={`${movie.title} trailer`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </section>
    </main>
  )
}

export default MovieDetails
