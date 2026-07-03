import { useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Dashboard from './components/Dashboard.jsx'
import Employees from './components/Employees.jsx'
import TimeTracking from './components/TimeTracking.jsx'
import Leave from './components/Leave.jsx'
import Evaluations from './components/Evaluations.jsx'
import SetupNotice from './components/SetupNotice.jsx'
import { useSupabaseTable } from './hooks/useSupabaseTable.js'
import { supabaseConfigured } from './lib/supabaseClient.js'

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  // Os hooks precisam ser chamados sempre na mesma ordem, então rodam mesmo
  // sem configuração — mas só fazem alguma coisa quando supabaseConfigured é true
  // (veja useSupabaseTable.js e supabaseClient.js).
  const employeesTable = useSupabaseTable('employees', 'id', true)
  const timeLogsTable = useSupabaseTable('time_logs', 'date', false)
  const leavesTable = useSupabaseTable('leaves', 'id', false)
  const evaluationsTable = useSupabaseTable('evaluations', 'id', false)

  if (!supabaseConfigured) {
    return <SetupNotice />
  }

  const loading =
    employeesTable.loading || timeLogsTable.loading || leavesTable.loading || evaluationsTable.loading

  const firstError =
    employeesTable.error || timeLogsTable.error || leavesTable.error || evaluationsTable.error

  return (
    <div className="app-shell">
      <Sidebar active={activeTab} onChange={setActiveTab} />
      <main className="main">
        {firstError && (
          <div className="form-panel" style={{ borderColor: 'var(--coral)', marginBottom: 20 }}>
            <strong>Erro ao conectar ao Supabase:</strong> {firstError}
            <div className="card-sub">
              Confira se a URL e a chave anon no arquivo .env estão corretas e se o script
              supabase_schema.sql foi executado no seu projeto.
            </div>
          </div>
        )}

        {loading ? (
          <p className="empty-state">Carregando dados...</p>
        ) : (
          <>
            {activeTab === 'dashboard' && (
              <Dashboard employees={employeesTable.rows} leaves={leavesTable.rows} evaluations={evaluationsTable.rows} />
            )}
            {activeTab === 'funcionarios' && (
              <Employees
                employees={employeesTable.rows}
                addEmployee={employeesTable.insert}
                removeEmployee={employeesTable.remove}
              />
            )}
            {activeTab === 'ponto' && (
              <TimeTracking
                employees={employeesTable.rows}
                timeLogs={timeLogsTable.rows}
                insertLog={timeLogsTable.insert}
                updateLog={timeLogsTable.update}
              />
            )}
            {activeTab === 'ferias' && (
              <Leave
                employees={employeesTable.rows}
                leaves={leavesTable.rows}
                addLeave={leavesTable.insert}
                setStatus={(id, status) => leavesTable.update(id, { status })}
              />
            )}
            {activeTab === 'avaliacoes' && (
              <Evaluations
                employees={employeesTable.rows}
                evaluations={evaluationsTable.rows}
                addEvaluation={evaluationsTable.insert}
              />
            )}
          </>
        )}
      </main>
    </div>
  )
}
