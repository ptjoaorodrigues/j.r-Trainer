# Preparar ligação Supabase própria — J.R Trainer V8

**Estado:** scaffold preparado; não existe ainda ligação real nem projeto Supabase V8 configurado. A V8 continua em demonstração/localStorage. A V7 não é usada nem alterada.

## Segurança antes de ligar
- Criar um projeto Supabase novo e exclusivo para V8 quando houver disponibilidade.
- Nunca usar a URL/chave do projeto V7.
- No browser só pode ser usada a chave pública `anon/publishable`; nunca `service_role`, password, secret API key ou token OAuth.
- A chave pública não substitui RLS. Todas as tabelas devem ter RLS ativo e políticas por utilizador autenticado.
- Não carregar dados reais de alunos, avaliações, saúde, NIF ou contactos até autenticação, RLS e política de privacidade serem validadas.

## Ficheiros preparados
- `js/supabase-config.example.js`: exemplo com placeholders, sem credenciais.
- `js/supabase-client.js`: inicializa cliente apenas quando configuração e SDK estão presentes; caso contrário mantém demo mode.
- `database/v8_students_schema.sql`: primeira tabela com trainer_id ligado a auth.users e políticas RLS por treinador. Executar apenas em backend V8 novo, depois de revisão.

## Configuração futura
1. Criar projeto Supabase independente para V8.
2. Em Authentication, configurar email/password e URL de redirecionamento para o domínio de teste/publicação V8.
3. No SQL Editor do projeto V8, rever e aplicar `database/v8_students_schema.sql`. Não executar no projeto V7.
4. Copiar `js/supabase-config.example.js` para `js/supabase-config.js` (ficheiro local não versionado, ou configuração de deployment segura) e preencher URL e chave pública do projeto V8.
5. Incluir na página, nesta ordem, a biblioteca Supabase JS v2, o ficheiro de configuração e `js/supabase-client.js`. Não ativar o modo Supabase antes de confirmar RLS e Auth.
6. Implementar e testar Auth real (signInWithPassword, getSession, signOut, resetPasswordForEmail), depois migrar os módulos de localStorage para consultas Supabase com user ID.
7. Testar com duas contas de treinador: cada conta só pode ver/editar os próprios registos; testar logout, sessão expirada, recuperação de password, erros de rede e exportação/eliminação de dados.

## Limitações atuais
- O scaffold não liga automaticamente os módulos existentes ao Supabase.
- O login V8 atual continua a ser uma demonstração de interface, não autenticação.
- O client bootstrap é uma base técnica isolada; não foi executado em browser nem validado com projeto remoto.
- O SQL é uma proposta inicial e ainda não foi aplicado nem auditado num projeto V8.
- O projeto ainda não está publicado como aplicação live.

## Próxima implementação
Depois de existir backend V8 próprio: implementar Auth real e teste de isolamento, começando por alunos, antes de migrar agenda, pagamentos, contratos, avaliações e outros módulos.
