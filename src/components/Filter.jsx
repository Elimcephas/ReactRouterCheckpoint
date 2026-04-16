function Filter({ title, rate, onFilterChange }) {
  return (
    <form className="filter-panel" onSubmit={(event) => event.preventDefault()}>
      <div className="filter-group">
        <label htmlFor="search-title">Search title</label>
        <input
          id="search-title"
          type="text"
          value={title}
          placeholder="Search by title"
          onChange={(event) => onFilterChange('title', event.target.value)}
        />
      </div>
      <div className="filter-group">
        <label htmlFor="rating-filter">Minimum rating</label>
        <select
          id="rating-filter"
          value={rate}
          onChange={(event) => onFilterChange('rate', Number(event.target.value))}
        >
          <option value={0}>All ratings</option>
          <option value={1}>1 star and up</option>
          <option value={2}>2 stars and up</option>
          <option value={3}>3 stars and up</option>
          <option value={4}>4 stars and up</option>
          <option value={5}>5 stars only</option>
        </select>
      </div>
    </form>
  )
}

export default Filter
