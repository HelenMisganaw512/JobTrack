const BADGE_CLASSES = {
  Applied: 'badge-applied',
  Interview: 'badge-interview',
  Offer: 'badge-offer',
  Rejected: 'badge-rejected',
};

function StatusBadge({ status }) {
  const badgeClass = BADGE_CLASSES[status] || 'badge-applied';

  return <span className={`status-badge ${badgeClass}`}>{status}</span>;
}

export default StatusBadge;
