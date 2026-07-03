# Painel RH

Aplicação web para gestão de RH: cadastro de funcionários, controle de ponto, gestão de férias/ausências e avaliações de desempenho.

Feita em **React + Vite**, com **Supabase** (Postgres) como backend — os dados ficam num banco compartilhado, acessível para qualquer pessoa que abra o app.

## 1. Criar o projeto no Supabase

1. Acesse [supabase.com](https://supabase.com) e crie uma conta (pode usar GitHub).
2. Clique em **"New project"**, dê um nome, crie uma senha de banco (guarde-a) e escolha uma região.
3. Aguarde ~2 minutos enquanto o projeto é criado.
4. Vá em **SQL Editor** (menu lateral) → **New query**, cole todo o conteúdo do arquivo [`supabase_schema.sql`](./supabase_schema.sql) deste projeto, e clique em **Run**. Isso cria as tabelas e insere alguns dados de exemplo.
5. Vá em **Settings** → **API**. Anote:
   - **Project URL**
   - **anon public key**

## 2. Configurar o projeto local

1. Copie o arquivo `.env.example` para um novo arquivo chamado `.env` (mesma pasta).
2. Abra o `.env` e preencha:
   ```
   VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co
   VITE_SUPABASE_ANON_KEY=sua-chave-anon-aqui
   ```
3. O arquivo `.env` já está no `.gitignore` — suas chaves não vão parar num repositório público.

## 3. Rodar localmente

Pré-requisito: [Node.js](https://nodejs.org) 18 ou superior.

```bash
npm install
npm run dev
```

Abra o endereço mostrado no terminal (ex: `http://localhost:5173`) — **não** abra o `index.html` clicando nele diretamente, ou vai dar tela branca (o navegador bloqueia isso por segurança).

Se o app mostrar "Configuração pendente", é porque o `.env` não foi criado ou está com valores errados — confira o passo 2.

## 4. Publicar (deixar acessível para o time)

1. Gere a versão de produção:
   ```bash
   npm run build
   ```
2. Publique a pasta `dist/` em um serviço de hospedagem estática:
   - **Vercel**: `npm i -g vercel` e depois `vercel --prod` na raiz do projeto (detecta Vite automaticamente). Nas configurações do projeto na Vercel, adicione as mesmas variáveis `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`.
   - **Netlify**: conecte o repositório com build command `npm run build` e publish directory `dist`, e adicione as mesmas variáveis de ambiente em Site settings → Environment variables.

Como as variáveis `VITE_*` são "públicas" (ficam visíveis no navegador), isso é normal e esperado com a chave **anon** do Supabase — ela é feita para ser usada no cliente. A segurança real vem das políticas de RLS (veja abaixo).

## Estrutura do projeto

```
supabase_schema.sql        # script para criar as tabelas no Supabase
.env.example                # modelo do arquivo de variáveis de ambiente
src/
├── App.jsx                  # componente raiz, gerencia abas e dados
├── main.jsx                  # ponto de entrada React
├── index.css                  # design system (cores, tipografia, componentes)
├── lib/supabaseClient.js       # cliente do Supabase
├── hooks/useSupabaseTable.js    # hook genérico de leitura/escrita no banco
└── components/
    ├── Sidebar.jsx
    ├── Dashboard.jsx
    ├── Employees.jsx
    ├── TimeTracking.jsx
    ├── Leave.jsx
    ├── Evaluations.jsx
    ├── SetupNotice.jsx      # tela mostrada se o .env não estiver configurado
    ├── StatusBadge.jsx
    ├── MetricCard.jsx
    └── Icons.jsx
```

## Sobre segurança (importante)

O script SQL cria políticas de **Row Level Security** abertas — qualquer pessoa com a chave anon (que fica visível no navegador) pode ler e escrever nas tabelas. Isso é adequado para um protótipo, projeto de portfólio ou uso interno de confiança.

Para um uso real em empresa, o próximo passo é adicionar **autenticação** (Supabase Auth) e trocar as políticas de `using (true)` por regras que exigam login, por exemplo `using (auth.uid() is not null)`, ou regras mais finas por cargo/departamento.

## Próximos passos sugeridos

- Adicionar login (Supabase Auth) e restringir as políticas de RLS.
- Exportar relatórios em PDF/Excel.
- Adicionar campos como salário, benefícios e foto do funcionário.
- Atualização em tempo real entre usuários com Supabase Realtime.
