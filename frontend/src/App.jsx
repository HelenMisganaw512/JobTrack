import { useEffect, useState } from 'react';
import {
  createApplication,
  deleteApplication,
  fetchApplications,
  updateApplication,
  updateApplicationStatus,
} from './api/applicationsApi.js';
import Header from './components/Header.jsx';
import SummaryCards from './components/SummaryCards.jsx';
import StatusMessage from './components/StatusMessage.jsx';
import ApplicationForm from './components/ApplicationForm.jsx';
import FilterBar from './components/FilterBar.jsx';
import ApplicationList from './components/ApplicationList.jsx';
import ConfirmModal from './components/ConfirmModal.jsx';

function App() {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasLoadError, setHasLoadError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);
  const [applicationToDelete, setApplicationToDelete] = useState(null);

  async function loadApplications() {
    setIsLoading(true);
    setHasLoadError(false);
    setErrorMessage('');

    try {
      const data = await fetchApplications();
      setApplications(data);
    } catch (error) {
      setHasLoadError(true);
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  // Load saved applications from the backend API once when the page first mounts.
  useEffect(() => {
    loadApplications();
  }, []);

  function handleToggleForm() {
    if (isFormOpen) {
      setIsFormOpen(false);
      setEditingApplication(null);
    } else {
      setEditingApplication(null);
      setIsFormOpen(true);
    }
  }

  function handleEditClick(application) {
    setEditingApplication(application);
    setIsFormOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleCancelForm() {
    setIsFormOpen(false);
    setEditingApplication(null);
  }

  async function handleFormSubmit(formData) {
    setIsSubmitting(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      if (editingApplication) {
        const updated = await updateApplication(editingApplication.id, formData);
        setApplications((previous) =>
          previous.map((item) => (item.id === updated.id ? updated : item))
        );
        setSuccessMessage(`Updated ${updated.role} at ${updated.company}.`);
      } else {
        const created = await createApplication(formData);
        setApplications((previous) => [created, ...previous]);
        setSuccessMessage(`Added ${created.role} at ${created.company}.`);
      }

      setIsFormOpen(false);
      setEditingApplication(null);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleQuickStatusChange(id, newStatus) {
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const updated = await updateApplicationStatus(id, newStatus);
      setApplications((previous) =>
        previous.map((item) => (item.id === updated.id ? updated : item))
      );
      setSuccessMessage(`Updated status for ${updated.company} to ${updated.status}.`);
    } catch (error) {
      setErrorMessage(error.message);
    }
  }

  async function handleConfirmDelete() {
    if (!applicationToDelete) {
      return;
    }

    setIsDeleting(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      await deleteApplication(applicationToDelete.id);
      setApplications((previous) =>
        previous.filter((item) => item.id !== applicationToDelete.id)
      );
      setSuccessMessage(
        `Deleted ${applicationToDelete.role} at ${applicationToDelete.company}.`
      );
      setApplicationToDelete(null);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsDeleting(false);
    }
  }

  function handleResetFilters() {
    setSearchQuery('');
    setStatusFilter('All');
  }

  // Filter applications in memory for instant search & status filtering.
  const filteredApplications = applications.filter((application) => {
    const matchesStatus = statusFilter === 'All' || application.status === statusFilter;
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      application.company.toLowerCase().includes(query) ||
      application.role.toLowerCase().includes(query);

    return matchesStatus && matchesSearch;
  });

  return (
    <div className="app-container">
      <Header onAddClick={handleToggleForm} isFormOpen={isFormOpen} />

      <SummaryCards applications={applications} />

      <StatusMessage
        type="error"
        message={errorMessage}
        onDismiss={() => setErrorMessage('')}
      />
      <StatusMessage
        type="success"
        message={successMessage}
        onDismiss={() => setSuccessMessage('')}
      />

      {isFormOpen && (
        <ApplicationForm
          initialValues={editingApplication}
          onSubmit={handleFormSubmit}
          onCancel={handleCancelForm}
          isSubmitting={isSubmitting}
        />
      )}

      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
      />

      <ApplicationList
        applications={filteredApplications}
        totalCount={applications.length}
        isLoading={isLoading}
        hasLoadError={hasLoadError}
        onRetry={loadApplications}
        onAddFirst={() => {
          setEditingApplication(null);
          setIsFormOpen(true);
        }}
        onResetFilters={handleResetFilters}
        onEdit={handleEditClick}
        onDeleteClick={(application) => setApplicationToDelete(application)}
        onStatusChange={handleQuickStatusChange}
      />

      <ConfirmModal
        application={applicationToDelete}
        isDeleting={isDeleting}
        onCancel={() => setApplicationToDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}

export default App;
