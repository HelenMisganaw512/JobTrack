import ApplicationCard from './ApplicationCard.jsx';

function ApplicationList({
  applications,
  totalCount,
  isLoading,
  hasLoadError,
  onRetry,
  onAddFirst,
  onResetFilters,
  onEdit,
  onDeleteClick,
  onStatusChange,
}) {
  if (isLoading) {
    return (
      <div className="state-box" aria-live="polite">
        <div className="spinner" />
        <h3>Loading applications...</h3>
        <p>Fetching your saved applications from the server.</p>
      </div>
    );
  }

  if (hasLoadError && totalCount === 0) {
    return (
      <div className="state-box">
        <h3>Could not load applications</h3>
        <p>Make sure the backend server is running and try again.</p>
        <button type="button" className="btn btn-primary" onClick={onRetry}>
          Retry
        </button>
      </div>
    );
  }

  if (totalCount === 0) {
    return (
      <div className="state-box">
        <h3>No applications yet</h3>
        <p>Start tracking your job search by adding your first internship or job application.</p>
        <button type="button" className="btn btn-primary" onClick={onAddFirst}>
          + Add Your First Application
        </button>
      </div>
    );
  }

  if (applications.length === 0) {
    return (
      <div className="state-box">
        <h3>No matching applications</h3>
        <p>Try a different search keyword or reset your status filter.</p>
        <button type="button" className="btn btn-secondary" onClick={onResetFilters}>
          Reset Filters
        </button>
      </div>
    );
  }

  return (
    <section className="applications-grid" aria-label="Job applications list">
      {applications.map((application) => (
        <ApplicationCard
          key={application.id}
          application={application}
          onEdit={onEdit}
          onDeleteClick={onDeleteClick}
          onStatusChange={onStatusChange}
        />
      ))}
    </section>
  );
}

export default ApplicationList;
