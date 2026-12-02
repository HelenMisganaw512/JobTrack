const API_BASE_URL = 'http://localhost:5000/api/applications';

/**
 * Shared fetch wrapper that handles network failures and JSON error responses
 * in one place so every API function stays short and readable.
 */
async function request(url, options = {}) {
  let response;

  try {
    response = await fetch(url, options);
  } catch {
    throw new Error(
      'Unable to reach the server. Please make sure the backend is running on http://localhost:5000.'
    );
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message = data?.error || `Request failed with status ${response.status}.`;
    throw new Error(message);
  }

  return data;
}

export function fetchApplications() {
  return request(API_BASE_URL);
}

export function createApplication(applicationData) {
  return request(API_BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(applicationData),
  });
}

export function updateApplication(id, applicationData) {
  return request(`${API_BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(applicationData),
  });
}

export function updateApplicationStatus(id, status) {
  return request(`${API_BASE_URL}/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });
}

export function deleteApplication(id) {
  return request(`${API_BASE_URL}/${id}`, {
    method: 'DELETE',
  });
}
