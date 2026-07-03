export default function SetupNotice() {
  return (
    <main className="setup-screen">
      <section className="setup-panel">
        <p className="mono">Configuração pendente</p>
        <h1 className="page-title">Conecte o Painel RH ao Supabase</h1>
        <p className="page-subtitle">
          Crie um arquivo .env com VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY, depois reinicie o servidor de desenvolvimento.
        </p>
        <div className="form-panel" style={{ marginTop: 18, marginBottom: 0 }}>
          <code>VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co</code>
          <code>VITE_SUPABASE_ANON_KEY=sua-chave-anon-public-aqui</code>
        </div>
      </section>
    </main>
  )
}
