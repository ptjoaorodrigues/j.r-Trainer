# J.R Trainer V8 — autenticação: preparação

## O que existe nesta etapa
`js/auth-layer.js` define o contrato independente da interface:
- `getSession()`
- `signInDemo(email)`
- `signOut()`
- `requestPasswordReset(email)`
- `requireAuthenticatedSession(session)`

A demonstração cria uma sessão temporária em `sessionStorage`; não valida uma palavra-passe nem protege dados no servidor.

## Importante
- `AUTH_MODE = "demo"` permanece ativo.
- Não usar dados reais nem credenciais reais no protótipo.
- A recuperação de palavra-passe não envia email nesta versão.
- Não inserir service-role keys, tokens OAuth ou passwords no código de frontend.
- A V7 não é alterada e a V8 ainda não está ligada a qualquer projeto Supabase.

## Para autenticação real
Quando houver um projeto Supabase exclusivamente destinado à V8:
1. instalar/importar o cliente Supabase de forma segura;
2. configurar apenas URL e chave anon/public no frontend;
3. implementar `signInWithPassword`, `getSession`, `signOut` e `resetPasswordForEmail`;
4. configurar redirect URL e página de recuperação;
5. proteger tabelas com RLS e associar cada registo ao `auth.uid()`;
6. validar login, logout, recuperação e isolamento entre duas contas de teste antes de publicar.

## Próxima verificação
A interface de login deve chamar `authRepository`, e as páginas de dados devem exigir uma sessão. Até essa ligação ser concluída, manter o protótipo explicitamente em modo demo.
