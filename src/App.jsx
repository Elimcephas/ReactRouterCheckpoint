import { useMemo, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Filter from './components/Filter.jsx'
import MovieList from './components/MovieList.jsx'
import MovieDetails from './components/MovieDetails.jsx'
import './App.css'

const initialMovies = [
  {
    id: 1,
    title: 'The Matrix',
    description: 'A hacker discovers the true nature of reality while fighting agents in a digital world.',
    posterURL: 'https://via.placeholder.com/300x450.png?text=The+Matrix',
    rating: 4.8,
    trailerURL: 'https://www.youtube.com/embed/vKQi3bBA1y8',
  },
  {
    id: 2,
    title: 'Spirited Away',
    description: 'A young girl becomes trapped in a magical world and must find a way to save her parents.',
    posterURL: 'https://via.placeholder.com/300x450.png?text=Spirited+Away',
    rating: 4.9,
    trailerURL: 'https://www.youtube.com/embed/ByXuk9QqQkk',
  },
  {
    id: 3,
    title: 'Stranger Things',
    description: 'A group of friends uncovers supernatural mysteries in their small town.',
    posterURL: 'https://via.placeholder.com/300x450.png?text=Stranger+Things',
    rating: 4.4,
    trailerURL: 'https://www.youtube.com/embed/mnd7sFt5c3A',
  },
]

function App() {
  const [movies, setMovies] = useState(initialMovies)
  const [filters, setFilters] = useState({ title: '', rate: 0 })
  const [formValues, setFormValues] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: 0,
    trailerURL: '',
  })

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesTitle = movie.title
        .toLowerCase()
        .includes(filters.title.toLowerCase())
      const matchesRating = movie.rating >= filters.rate
      return matchesTitle && matchesRating
    })
  }, [filters.rate, filters.title, movies])

  const handleFilterChange = (field, value) => {
    setFilters((current) => ({ ...current, [field]: value }))
  }

  const handleFormChange = (field, value) => {
    setFormValues((current) => ({ ...current, [field]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const newMovie = {
      id: Date.now(),
      title: formValues.title.trim(),
      description: formValues.description.trim(),
      posterURL:
        formValues.posterURL.trim() ||
        'https://via.placeholder.com/300x450.png?text=New+Movie',
      rating: Number(formValues.rating) || 0,
      trailerURL:
        formValues.trailerURL.trim() ||
        'https://www.youtube.com/embed/dQw4w9WgXcQ',
    }

    if (!newMovie.title || !newMovie.description) {
      return
    }

    setMovies((current) => [newMovie, ...current])
    setFormValues({ title: '', description: '', posterURL: '', rating: 0, trailerURL: '' })
  }

  const homePage = (
    <main className="app-shell">
      <header className="app-header">
        <h1>Movie Explorer</h1>
        <p>Share your favorite movies and TV shows, then filter by title or rating.</p>
      </header>

      <section className="controls-section">
        <div className="panel panel-filter">
          <h2>Filter Movies</h2>
          <Filter
            title={filters.title}
            rate={filters.rate}
            onFilterChange={handleFilterChange}
          />
        </div>

        <div className="panel panel-form">
          <h2>Add a new movie</h2>
          <form className="movie-form" onSubmit={handleSubmit}>
            <label>
              Title
              <input
                type="text"
                value={formValues.title}
                onChange={(event) => handleFormChange('title', event.target.value)}
                placeholder="Movie or show title"
                required
              />
            </label>
            <label>
              Description
              <textarea
                value={formValues.description}
                onChange={(event) => handleFormChange('description', event.target.value)}
                placeholder="Why do you love it?"
                required
              />
            </label>
            <label>
              Poster URL
              <input
                type="url"
                value={formValues.posterURL}
                onChange={(event) => handleFormChange('posterURL', event.target.value)}
                placeholder="https://..."
              />
            </label>
            <label>
              Trailer URL
              <input
                type="url"
                value={formValues.trailerURL}
                onChange={(event) => handleFormChange('trailerURL', event.target.value)}
                placeholder="https://www.youtube.com/embed/..."
              />
            </label>
            <label>
              Rating
              <input
                type="number"
                min="0"
                max="5"
                step="0.1"
                value={formValues.rating}
                onChange={(event) => handleFormChange('rating', Number(event.target.value))}
              />
            </label>
            <button type="submit">Add movie</button>
          </form>
        </div>
      </section>

      <section className="panel panel-movies">
        <h2>Movie list</h2>
        <MovieList movies={filteredMovies} />
      </section>
    </main>
  )

  return (
    <Routes>
      <Route path="/" element={homePage} />
      <Route path="/movies/:id" element={<MovieDetails movies={movies} />} />
    </Routes>
  )
}

export default App
