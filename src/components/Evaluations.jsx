import { useState } from 'react'
import { Icon } from './Icons.jsx'

const initialForm = {
  emp_id: '',
  periodo: '',
  nota: 4,
  comentario: '',
}

export default function Evaluations({ employees, evaluations, addEvaluation }) {
  const [form, setForm] = useState(initialForm)

  const submit = async (event) => {
    event.preventDefault()
    const saved = await addEvaluation({ ...form, emp_id: Number(form.emp_id), nota: Number(form.nota) })
    if (saved) setForm(initialForm)
  }

  return (
    <>
      <header className="page-header">
        <h1 className="page-title">Avaliações</h1>
        <p className="page-subtitle">Registre ciclos de desempenho e feedbacks objetivos.</p>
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
          <Field label="Período" value={form.periodo} onChange={(periodo) => setForm({ ...form, periodo })} required />
          <label className="field">
            <span>Nota</span>
            <div className="range-row">
              <input min="1" max="5" type="range" value={form.nota} onChange={(event) => setForm({ ...form, nota: event.target.value })} />
              <span className="range-out">{form.nota}</span>
            </div>
          </label>
        </div>
        <label className="field">
          <span>Comentário</span>
          <textarea rows="3" value={form.comentario} onChange={(event) => setForm({ ...form, comentario: event.target.value })} />
        </label>
        <button className="btn btn-primary" type="submit" disabled={employees.length === 0}>Salvar avaliação</button>
      </form>

      {evaluations.length === 0 ? (
        <p className="empty-state">Nenhuma avaliação cadastrada.</p>
      ) : (
        evaluations.map((evaluation) => {
          const employee = employees.find((item) => item.id === evaluation.emp_id)
          return (
            <article className="index-card stacked" key={evaluation.id}>
              <div className="toolbar" style={{ marginBottom: 0 }}>
                <div>
                  <div className="card-title">{employee?.name ?? 'Funcionário removido'}</div>
                  <div className="card-sub">{evaluation.periodo}</div>
                </div>
                <div className="stars" aria-label={`${evaluation.nota} de 5`}>
                  {Array.from({ length: 5 }, (_, index) => (
                    <Icon key={index} name="star" />
                  )).map((star, index) => (
                    <span key={index} style={{ color: index < evaluation.nota ? 'var(--amber)' : 'var(--line-strong)' }}>{star}</span>
                  ))}
                </div>
              </div>
              {evaluation.comentario && <div className="card-sub">{evaluation.comentario}</div>}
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
