function StatCard({ label, count, variantClass = '' }) {
  return (
    <div className={`stat-card ${variantClass}`}>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{count}</div>
    </div>
  );
}

export default StatCard;
