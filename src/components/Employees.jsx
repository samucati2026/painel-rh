import { useState } from 'react'
import { Icon } from './Icons.jsx'
import StatusBadge from './StatusBadge.jsx'

const initialForm = {
  name: '',
  cargo: '',
  dept: '',
  admissao: '',
  status: 'ativo',
}

export default function Employees({ employees, addEmployee, removeEmployee }) {
  const [form, setForm] = useState(initialForm)

  const submit = async (event) => {
    event.preventDefault()
    const saved = await addEmployee(form)
    if (saved) setForm(initialForm)
  }

  return (
    <>
      <header className="page-header">
        <h1 className="page-title">Funcionários</h1>
        <p className="page-subtitle">Cadastro central para equipe, cargo, área e status atual.</p>
      </header>

      <form className="form-panel" onSubmit={submit}>
        <div className="form-row">
          <Field label="Nome" value={form.name} onChange={(name) => setForm({ ...form, name })} required />
          <Field label="Cargo" value={form.cargo} onChange={(cargo) => setForm({ ...form, cargo })} required />
        </div>
        <div className="form-row">
          <Field label="Departamento" value={form.dept} onChange={(dept) => setForm({ ...form, dept })} required />
          <Field label="Admissão" type="date" value={form.admissao} onChange={(admissao) => setForm({ ...form, admissao })} required />
          <label className="field">
            <span>Status</span>
            <select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>
              <option value="ativo">Ativo</option>
              <option value="ferias">Férias</option>
              <option value="inativo">Inativo</option>
            </select>
          </label>
        </div>
        <button className="btn btn-primary" type="submit">
          <Icon name="plus" />
          Adicionar
        </button>
      </form>

      <div className="toolbar">
        <span className="count-label">{employees.length} funcionários cadastrados</span>
      </div>

      {employees.length === 0 ? (
        <p className="empty-state">Nenhum funcionário cadastrado.</p>
      ) : (
        employees.map((employee) => (
          <article className="index-card" key={employee.id}>
            <div className="avatar">{initials(employee.name)}</div>
            <div style={{ flex: 1 }}>
              <div className="card-title">{employee.name}</div>
              <div className="card-sub">
                {employee.cargo} · {employee.dept} · desde {formatDate(employee.admissao)}
              </div>
            </div>
            <StatusBadge status={employee.status} />
            <button className="btn btn-icon danger" type="button" aria-label={`Remover ${employee.name}`} onClick={() => removeEmployee(employee.id)}>
              <Icon name="trash" />
            </button>
          </article>
        ))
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
