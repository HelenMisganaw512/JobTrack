const STATUS_OPTIONS = ['All', 'Applied', 'Interview', 'Offer', 'Rejected'];

function FilterBar({ searchQuery, onSearchChange, statusFilter, onStatusFilterChange }) {
  return (
    <section className="filter-bar" aria-label="Filter applications">
      <input
        type="search"
        className="search-input"
        placeholder="Search by company or role..."
        value={searchQuery}
        onChange={(event) => onSearchChange(event.target.value)}
        aria-label="Search applications"
      />

      <div className="filter-pills" role="group" aria-label="Filter by status">
        {STATUS_OPTIONS.map((status) => (
          <button
            key={status}
            type="button"
            className={`filter-pill ${statusFilter === status ? 'active' : ''}`}
            onClick={() => onStatusFilterChange(status)}
          >
            {status}
          </button>
        ))}
      </div>
    </section>
  );
}

export default FilterBar;
