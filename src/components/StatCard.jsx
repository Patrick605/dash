import './StatCard.css';

export default function StatCard({ title, value, subtitle, icon, featured, delay }) {
  return (
    <div className={`stat-card animate-fade-in delay-${delay} ${featured ? 'featured' : ''}`}>
      <div className="stat-label">
        <span className="stat-icon">{icon}</span>
        {title}
      </div>
      <div className="stat-value">{value}</div>
      {subtitle && <div className="stat-subtitle">{subtitle}</div>}
      
      {featured && (
        <div className="stat-badge">
          ✦ +12% este mês
        </div>
      )}
    </div>
  );
}
