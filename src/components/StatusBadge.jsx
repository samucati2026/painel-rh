const toneByStatus = {
  ativo: 'green',
  aprovado: 'green',
  pendente: 'amber',
  ferias: 'amber',
  inativo: 'gray',
  recusado: 'coral',
}

export default function StatusBadge({ status }) {
  const normalized = String(status || 'pendente').toLowerCase()
  const tone = toneByStatus[normalized] ?? 'gray'
  return <span className={`badge badge-${tone}`}>{status}</span>
}
