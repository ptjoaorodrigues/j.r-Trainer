# J.R Trainer V8 — camada de dados e caminho para Supabase

## Estado atual
- A V8 está isolada em `develop/v8`; a V7 e o seu backend não são alterados.
- `js/data-layer.js` define uma interface de repositório de alunos e uma implementação de demonstração em `localStorage`.
- **Ainda não existe autenticação nem ligação real ao Supabase nesta camada.**
- Não introduzir nomes, contactos, NIF, dados de saúde ou dados reais de alunos no protótipo local.

## Interface disponível
`studentsRepository`:
- `list()`
- `get(id)`
- `create(input)`
- `update(id, input)`
- `remove(id)`
- `exportDemoJson()`

A UI deve chamar esta interface em vez de ler/escrever diretamente no armazenamento. Assim, a implementação pode ser substituída por Supabase sem reescrever os ecrãs.

## Próxima integração real
1. Confirmar qual projeto Supabase será exclusivamente da V8 — não reutilizar nem alterar o projeto V7.
2. Criar e rever a migração da tabela `v8_students` e respetivas políticas RLS.
3. Adicionar Supabase Auth (login, sessão, logout e recuperação de palavra-passe).
4. Configurar URL do projeto e chave anon/public no ambiente da V8. Nunca incluir service-role key ou OAuth secrets no HTML/JavaScript do navegador.
5. Implementar repositório Supabase, filtrando os registos por utilizador autenticado e deixando RLS impor a separação.
6. Testar com dados fictícios: dois utilizadores não devem conseguir ver, editar ou apagar os alunos um do outro; testar logout, falhas de rede e recuperação de sessão.
7. Só depois de aprovação explícita publicar a V8 e considerar dados reais.

## Nota
O schema SQL existente em `database/v8_students_schema.sql` é uma proposta para backend novo. Não executar no projeto V7.
