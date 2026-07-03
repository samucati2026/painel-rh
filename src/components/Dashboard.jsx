import MetricCard from './MetricCard.jsx'
import StatusBadge from './StatusBadge.jsx'

export default function Dashboard({ employees, leaves, evaluations }) {
  const activeEmployees = employees.filter((employee) => employee.status === 'ativo').length
  const pendingLeaves = leaves.filter((leave) => leave.status === 'pendente').length
  const averageScore = evaluations.length
    ? (evaluations.reduce((total, evaluation) => total + Number(evaluation.nota), 0) / evaluations.length).toFixed(1)
    : '0.0'

  return (
    <>
      <header className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Resumo operacional de pessoas, férias e avaliações.</p>
      </header>

      <div className="metric-grid">
        <MetricCard icon="people" label="Funcionários ativos" value={activeEmployees} />
        <MetricCard icon="leave" label="Solicitações pendentes" value={pendingLeaves} />
        <MetricCard icon="star" label="Média de avaliação" value={averageScore} />
      </div>

      <section>
        <div className="toolbar">
          <h2 className="page-title" style={{ fontSize: 20 }}>Movimentos recentes</h2>
          <span className="count-label">{leaves.length} registros de ausência</span>
        </div>

        {leaves.length === 0 ? (
          <p className="empty-state">Nenhuma ausência registrada.</p>
        ) : (
          leaves.slice(0, 5).map((leave) => {
            const employee = employees.find((item) => item.id === leave.emp_id)
            return (
              <article className="index-card" key={leave.id}>
                <div className="avatar">{initials(employee?.name ?? 'RH')}</div>
                <div style={{ flex: 1 }}>
                  <div className="card-title">{employee?.name ?? 'Funcionário removido'}</div>
                  <div className="card-sub">
                    {leave.tipo} · {formatDate(leave.inicio)} até {formatDate(leave.fim)}
                  </div>
                </div>
                <StatusBadge status={leave.status} />
              </article>
            )
          })
        )}
      </section>
    </>
  )
}

function initials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

function formatDate(value) {
  return new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC' }).format(new Date(`${value}T00:00:00Z`))
}
