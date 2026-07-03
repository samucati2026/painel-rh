import { Icon } from './Icons.jsx'

export default function MetricCard({ icon, label, value }) {
  return (
    <section className="metric-card">
      <div className="metric-label">
        <Icon name={icon} />
        {label}
      </div>
      <div className="metric-value">{value}</div>
    </section>
  )
}
