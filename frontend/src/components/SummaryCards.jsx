import StatCard from './StatCard.jsx';

function SummaryCards({ applications }) {
  const totalCount = applications.length;
  const appliedCount = applications.filter((item) => item.status === 'Applied').length;
  const interviewCount = applications.filter((item) => item.status === 'Interview').length;
  const offerCount = applications.filter((item) => item.status === 'Offer').length;
  const rejectedCount = applications.filter((item) => item.status === 'Rejected').length;

  return (
    <section className="summary-grid" aria-label="Application summary">
      <StatCard label="Total" count={totalCount} />
      <StatCard label="Applied" count={appliedCount} variantClass="stat-applied" />
      <StatCard label="Interview" count={interviewCount} variantClass="stat-interview" />
      <StatCard label="Offers" count={offerCount} variantClass="stat-offer" />
      <StatCard label="Rejected" count={rejectedCount} variantClass="stat-rejected" />
    </section>
  );
}

export default SummaryCards;
