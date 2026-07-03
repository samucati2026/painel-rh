import { useState } from 'react'
import StatusBadge from './StatusBadge.jsx'

const initialForm = {
  emp_id: '',
  tipo: 'Férias',
  inicio: '',
  fim: '',
  status: 'pendente',
}

export default function Leave({ employees, leaves, addLeave, setStatus }) {
  const [form, setForm] = useState(initialForm)

  const submit = async (event) => {
    event.preventDefault()
    const saved = await addLeave({ ...form, emp_id: Number(form.emp_id) })
    if (saved) setForm(initialForm)
  }

  return (
    <>
      <header className="page-header">
        <h1 className="page-title">Férias e ausências</h1>
        <p className="page-subtitle">Acompanhe solicitações, períodos e aprovações.</p>
      </header>

      <form className="form-panel" onSubmit={submit}>
        <div className="form-row">
          <label className="field">
            <span>Funcionário</span>
            <select value={form.emp_id} onChange={(event) => setForm({ ...form, emp_id: event.target.value })} required>
              <option value="" disabled>Selecione</option>
              {employees.map((employee) => (
                <option key={employee.id} value={employee.id}>{employee.name}</option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Tipo</span>
            <select value={form.tipo} onChange={(event) => setForm({ ...form, tipo: event.target.value })}>
              <option>Férias</option>
              <option>Atestado médico</option>
              <option>Folga</option>
              <option>Licença</option>
            </select>
          </label>
          <Field label="Início" type="date" value={form.inicio} onChange={(inicio) => setForm({ ...form, inicio })} required />
          <Field label="Fim" type="date" value={form.fim} onChange={(fim) => setForm({ ...form, fim })} required />
        </div>
        <button className="btn btn-primary" type="submit" disabled={employees.length === 0}>Registrar ausência</button>
      </form>

      {leaves.length === 0 ? (
        <p className="empty-state">Nenhuma ausência cadastrada.</p>
      ) : (
        leaves.map((leave) => {
          const employee = employees.find((item) => item.id === leave.emp_id)
          return (
            <article className="index-card" key={leave.id}>
              <div style={{ flex: 1 }}>
                <div className="card-title">{employee?.name ?? 'Funcionário removido'}</div>
                <div className="card-sub">
                  {leave.tipo} · {formatDate(leave.inicio)} até {formatDate(leave.fim)}
                </div>
              </div>
              <StatusBadge status={leave.status} />
              <select value={leave.status} onChange={(event) => setStatus(leave.id, event.target.value)} aria-label="Alterar status">
                <option value="pendente">Pendente</option>
                <option value="aprovado">Aprovado</option>
                <option value="recusado">Recusado</option>
              </select>
            </article>
          )
        })
      )}
    </>
  )
}

function Field({ label, value, onChange, type = 'text', required = false }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input type={type} value={value} onChange={(event) => onChange(event.target.value)} required={required} />
    </label>
  )
}

function formatDate(value) {
  return new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC' }).format(new Date(`${value}T00:00:00Z`))
}
