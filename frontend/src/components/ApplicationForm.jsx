import { useEffect, useState } from 'react';

function getTodayDate() {
  return new Date().toISOString().slice(0, 10);
}

function getDefaultFormData() {
  return {
    company: '',
    role: '',
    status: 'Applied',
    work_mode: 'Remote',
    applied_date: getTodayDate(),
    job_url: '',
    notes: '',
  };
}

function ApplicationForm({ initialValues, onSubmit, onCancel, isSubmitting }) {
  const [formData, setFormData] = useState(getDefaultFormData);
  const [validationError, setValidationError] = useState('');

  const isEditing = Boolean(initialValues);

  // Sync form inputs whenever the user switches between Add mode and Edit mode.
  useEffect(() => {
    if (initialValues) {
      setFormData({
        company: initialValues.company || '',
        role: initialValues.role || '',
        status: initialValues.status || 'Applied',
        work_mode: initialValues.work_mode || 'Remote',
        applied_date: initialValues.applied_date || getTodayDate(),
        job_url: initialValues.job_url || '',
        notes: initialValues.notes || '',
      });
    } else {
      setFormData(getDefaultFormData());
    }
    setValidationError('');
  }, [initialValues]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!formData.company.trim()) {
      setValidationError('Please enter a company name.');
      return;
    }

    if (!formData.role.trim()) {
      setValidationError('Please enter a role title.');
      return;
    }

    if (formData.job_url.trim()) {
      try {
        const parsed = new URL(formData.job_url.trim());
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
          setValidationError('Job URL must start with http:// or https://.');
          return;
        }
      } catch {
        setValidationError('Please enter a valid Job URL (e.g. https://company.com/careers).');
        return;
      }
    }

    setValidationError('');
    onSubmit({
      company: formData.company.trim(),
      role: formData.role.trim(),
      status: formData.status,
      work_mode: formData.work_mode,
      applied_date: formData.applied_date,
      job_url: formData.job_url.trim(),
      notes: formData.notes.trim(),
    });
  }

  return (
    <section className="form-panel" aria-label={isEditing ? 'Edit Application' : 'Add Application'}>
      <div className="form-header">
        <h2>{isEditing ? 'Edit Application' : 'Add New Application'}</h2>
      </div>

      {validationError && <p className="form-error">{validationError}</p>}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="company">Company *</label>
            <input
              id="company"
              name="company"
              type="text"
              placeholder="e.g. Acme Tech"
              value={formData.company}
              onChange={handleChange}
              disabled={isSubmitting}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="role">Role *</label>
            <input
              id="role"
              name="role"
              type="text"
              placeholder="e.g. Software Engineer Intern"
              value={formData.role}
              onChange={handleChange}
              disabled={isSubmitting}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              disabled={isSubmitting}
            >
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="work_mode">Work Mode</label>
            <select
              id="work_mode"
              name="work_mode"
              value={formData.work_mode}
              onChange={handleChange}
              disabled={isSubmitting}
            >
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
              <option value="On-site">On-site</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="applied_date">Applied Date</label>
            <input
              id="applied_date"
              name="applied_date"
              type="date"
              value={formData.applied_date}
              onChange={handleChange}
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="job_url">Job Posting URL</label>
            <input
              id="job_url"
              name="job_url"
              type="url"
              placeholder="https://example.com/jobs/123"
              value={formData.job_url}
              onChange={handleChange}
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group full-width">
            <label htmlFor="notes">Notes</label>
            <textarea
              id="notes"
              name="notes"
              rows="3"
              placeholder="Interview dates, referral info, key requirements..."
              value={formData.notes}
              onChange={handleChange}
              disabled={isSubmitting}
            />
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : isEditing ? 'Save Changes' : 'Add Application'}
          </button>
        </div>
      </form>
    </section>
  );
}

export default ApplicationForm;
