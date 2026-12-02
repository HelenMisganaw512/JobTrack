function StatusMessage({ type, message, onDismiss }) {
  if (!message) {
    return null;
  }

  return (
    <div className={`status-message ${type}`} role="alert">
      <span>{message}</span>
      <button
        type="button"
        className="status-close-btn"
        onClick={onDismiss}
        aria-label="Dismiss message"
      >
        &times;
      </button>
    </div>
  );
}

export default StatusMessage;
