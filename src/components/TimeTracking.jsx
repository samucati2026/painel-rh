import { useState } from 'react'

export default function TimeTracking({ employees, timeLogs, insertLog, updateLog }) {
  const [form, setForm] = useState({
    emp_id: employees[0]?.id ?? '',
    date: new Date().toISOString().slice(0, 10),
    entrada: '',
    saida: '',
  })

  const submit = async (event) => {
    event.preventDefault()
    await insertLog({ ...form, emp_id: Number(form.emp_id), entrada: form.entrada || null, saida: form.saida || null })
    setForm({ ...form, entrada: '', saida: '' })
  }

  return (
    <>
      <header className="page-header">
        <h1 className="page-title">Controle de ponto</h1>
        <p className="page-subtitle">Registre entrada e saída por funcionário e data.</p>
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
          <Field label="Data" type="date" value={form.date} onChange={(date) => setForm({ ...form, date })} required />
          <Field label="Entrada" type="time" value={form.entrada} onChange={(entrada) => setForm({ ...form, entrada })} />
          <Field label="Saída" type="time" value={form.saida} onChange={(saida) => setForm({ ...form, saida })} />
        </div>
        <button className="btn btn-primary" type="submit" disabled={employees.length === 0}>Registrar ponto</button>
      </form>

      {timeLogs.length === 0 ? (
        <p className="empty-state">Nenhum registro de ponto.</p>
      ) : (
        timeLogs.map((log) => {
          const employee = employees.find((item) => item.id === log.emp_id)
          return (
            <article className="index-card" key={log.id}>
              <div style={{ flex: 1 }}>
                <div className="card-title">{employee?.name ?? 'Funcionário removido'}</div>
                <div className="card-sub">{formatDate(log.date)}</div>
              </div>
              <TimeEditor label="Entrada" value={log.entrada ?? ''} onSave={(entrada) => updateLog(log.id, { entrada: entrada || null })} />
              <TimeEditor label="Saída" value={log.saida ?? ''} onSave={(saida) => updateLog(log.id, { saida: saida || null })} />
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

function TimeEditor({ label, value, onSave }) {
  return (
    <label className="field" style={{ maxWidth: 130 }}>
      <span>{label}</span>
      <input type="time" value={value.slice(0, 5)} onChange={(event) => onSave(event.target.value)} />
    </label>
  )
}

function formatDate(value) {
  return new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC' }).format(new Date(`${value}T00:00:00Z`))
}
