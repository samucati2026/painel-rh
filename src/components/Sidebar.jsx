import { Icon } from './Icons.jsx'

const tabs = [
  ['dashboard', 'Dashboard', 'dashboard'],
  ['funcionarios', 'Funcionários', 'people'],
  ['ponto', 'Ponto', 'clock'],
  ['ferias', 'Férias', 'leave'],
  ['avaliacoes', 'Avaliações', 'star'],
]

export default function Sidebar({ active, onChange }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        Painel RH
        <span>Operações de pessoas</span>
      </div>
      {tabs.map(([id, label, icon]) => (
        <button key={id} className={`tab-btn ${active === id ? 'active' : ''}`} onClick={() => onChange(id)}>
          <Icon name={icon} />
          {label}
        </button>
      ))}
    </aside>
  )
}
