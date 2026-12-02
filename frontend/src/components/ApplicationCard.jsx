import StatusBadge from './StatusBadge.jsx';

function ApplicationCard({ application, onEdit, onDeleteClick, onStatusChange }) {
  return (
    <article className="application-card">
      <div>
        <div className="card-top">
          <div>
            <h3 className="card-company">{application.company}</h3>
            <p className="card-role">{application.role}</p>
          </div>
          <StatusBadge status={application.status} />
        </div>

        <div className="card-meta" style={{ marginTop: '12px' }}>
          <span>Mode: {application.work_mode}</span>
          <span>Applied: {application.applied_date}</span>
        </div>

        {application.job_url && (
          <div style={{ marginTop: '10px' }}>
            <a
              href={application.job_url}
              target="_blank"
              rel="noopener noreferrer"
              className="card-link"
            >
              View Job Posting &rarr;
            </a>
          </div>
        )}

        {application.notes && (
          <p className="card-notes" style={{ marginTop: '12px' }}>
            {application.notes}
          </p>
        )}
      </div>

      <div className="card-footer">
        <select
          className="status-select"
          value={application.status}
          onChange={(event) => onStatusChange(application.id, event.target.value)}
          aria-label={`Change status for ${application.company} ${application.role}`}
        >
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>

        <div className="card-actions">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onEdit(application)}
          >
            Edit
          </button>
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={() => onDeleteClick(application)}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default ApplicationCard;
