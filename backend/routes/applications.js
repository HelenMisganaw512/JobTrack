import express from 'express';
import db from '../db/database.js';

const router = express.Router();

const VALID_STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];
const VALID_WORK_MODES = ['Remote', 'Hybrid', 'On-site'];

/**
 * Parses and validates a route parameter ID.
 * Returns a positive integer or null if invalid.
 */
function parseId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  return id;
}

/**
 * Validates and normalizes request body fields for creating or updating an application.
 * Returns either { error: string } or { data: object }.
 */
function validateApplicationInput(body) {
  const company = typeof body.company === 'string' ? body.company.trim() : '';
  const role = typeof body.role === 'string' ? body.role.trim() : '';
  const status = typeof body.status === 'string' ? body.status.trim() : 'Applied';
  const workMode = typeof body.work_mode === 'string' ? body.work_mode.trim() : 'Remote';
  const today = new Date().toISOString().slice(0, 10);
  const appliedDate =
    typeof body.applied_date === 'string' && body.applied_date.trim()
      ? body.applied_date.trim()
      : today;
  const jobUrl = typeof body.job_url === 'string' ? body.job_url.trim() : '';
  const notes = typeof body.notes === 'string' ? body.notes.trim() : '';

  if (!company) {
    return { error: 'Company name is required.' };
  }

  if (!role) {
    return { error: 'Role title is required.' };
  }

  if (!VALID_STATUSES.includes(status)) {
    return { error: `Status must be one of: ${VALID_STATUSES.join(', ')}.` };
  }

  if (!VALID_WORK_MODES.includes(workMode)) {
    return { error: `Work mode must be one of: ${VALID_WORK_MODES.join(', ')}.` };
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(appliedDate)) {
    return { error: 'Applied date must be in YYYY-MM-DD format.' };
  }

  if (jobUrl) {
    try {
      const parsedUrl = new URL(jobUrl);
      if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
        return { error: 'Job URL must start with http:// or https://.' };
      }
    } catch {
      return { error: 'Please enter a valid Job URL (for example, https://example.com/job).' };
    }
  }

  return {
    data: {
      company,
      role,
      status,
      work_mode: workMode,
      applied_date: appliedDate,
      job_url: jobUrl,
      notes,
    },
  };
}

// GET /api/applications - Read all applications (supports optional ?status= and ?search=)
router.get('/', (req, res) => {
  const { status, search } = req.query;
  const conditions = [];
  const params = [];

  if (typeof status === 'string' && status.trim() && status !== 'All') {
    conditions.push('status = ?');
    params.push(status.trim());
  }

  if (typeof search === 'string' && search.trim()) {
    const searchTerm = `%${search.trim()}%`;
    conditions.push('(company LIKE ? OR role LIKE ?)');
    params.push(searchTerm, searchTerm);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const query = `
    SELECT * FROM applications
    ${whereClause}
    ORDER BY applied_date DESC, id DESC
  `;

  const applications = db.prepare(query).all(...params);
  res.json(applications);
});

// GET /api/applications/:id - Read a single application by ID
router.get('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Invalid application ID.' });
  }

  const application = db.prepare('SELECT * FROM applications WHERE id = ?').get(id);
  if (!application) {
    return res.status(404).json({ error: 'Application not found.' });
  }

  return res.json(application);
});

// POST /api/applications - Create a new application
router.post('/', (req, res) => {
  const validation = validateApplicationInput(req.body || {});
  if (validation.error) {
    return res.status(400).json({ error: validation.error });
  }

  const { company, role, status, work_mode, applied_date, job_url, notes } = validation.data;

  // Use parameterized placeholders (?) so user input is safely escaped by SQLite.
  const insertStatement = db.prepare(`
    INSERT INTO applications (company, role, status, work_mode, applied_date, job_url, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const result = insertStatement.run(
    company,
    role,
    status,
    work_mode,
    applied_date,
    job_url,
    notes
  );

  const createdApplication = db
    .prepare('SELECT * FROM applications WHERE id = ?')
    .get(Number(result.lastInsertRowid));

  return res.status(201).json(createdApplication);
});

// PUT /api/applications/:id - Update all fields of an existing application
router.put('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Invalid application ID.' });
  }

  const existing = db.prepare('SELECT id FROM applications WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Application not found.' });
  }

  const validation = validateApplicationInput(req.body || {});
  if (validation.error) {
    return res.status(400).json({ error: validation.error });
  }

  const { company, role, status, work_mode, applied_date, job_url, notes } = validation.data;

  db.prepare(`
    UPDATE applications
    SET company = ?,
        role = ?,
        status = ?,
        work_mode = ?,
        applied_date = ?,
        job_url = ?,
        notes = ?,
        updated_at = datetime('now')
    WHERE id = ?
  `).run(company, role, status, work_mode, applied_date, job_url, notes, id);

  const updatedApplication = db.prepare('SELECT * FROM applications WHERE id = ?').get(id);
  return res.json(updatedApplication);
});

// PATCH /api/applications/:id/status - Quickly update only the status of an application
router.patch('/:id/status', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Invalid application ID.' });
  }

  const status = typeof req.body?.status === 'string' ? req.body.status.trim() : '';
  if (!VALID_STATUSES.includes(status)) {
    return res.status(400).json({ error: `Status must be one of: ${VALID_STATUSES.join(', ')}.` });
  }

  const result = db
    .prepare("UPDATE applications SET status = ?, updated_at = datetime('now') WHERE id = ?")
    .run(status, id);

  if (result.changes === 0) {
    return res.status(404).json({ error: 'Application not found.' });
  }

  const updatedApplication = db.prepare('SELECT * FROM applications WHERE id = ?').get(id);
  return res.json(updatedApplication);
});

// DELETE /api/applications/:id - Delete an application
router.delete('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Invalid application ID.' });
  }

  const result = db.prepare('DELETE FROM applications WHERE id = ?').run(id);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Application not found.' });
  }

  return res.json({ message: 'Application deleted successfully.', id });
});

export default router;
