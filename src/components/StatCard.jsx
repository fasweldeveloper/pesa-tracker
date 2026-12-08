
export default function StatCard({
  title,
  amount,
  icon: Icon,
  tone,
  change,
  note
}) {
  return (
    <article className="stat-card">

      <div className="stat-top">
        <span>{title}</span>

        <div className={`stat-icon ${tone}`}>
          <Icon />
        </div>
      </div>

      <h2>{amount}</h2>

      <div className="stat-foot">
        <span className="stat-change">{change}</span>
        <span>{note}</span>
      </div>

    </article>
  );
}
