function FilterBook({ query, onFilter }) {
  return (
    <label className="search-field">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" />
      </svg>
      <span className="sr-only">Search by title or author</span>
      <input type="search" value={query} placeholder="Search title or author" onChange={(event) => onFilter(event.target.value)} />
    </label>
  );
}

export default FilterBook;
