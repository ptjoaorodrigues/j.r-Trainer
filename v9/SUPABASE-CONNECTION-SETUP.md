# Preparar ligação Supabase própria — J.R Trainer V8

**Estado:** V8 configurada para autenticação Supabase e módulo Alunos com o backend existente `jr-trainer-platform` (projeto `xfydklqnjvetunhjngff`). Não foi criado projeto novo. A V7 continua no projeto independente `jr-trainer-v7` e não é usada nem alterada.

## Segurança antes de ligar
- V8 usa `jr-trainer-platform`, partilhado com a aplicação/plataforma existente; confirmar que as tabelas e RLS se mantêm compatíveis.
- Nunca usar URL/chave do projeto V7.
- No browser só pode ser usada chave pública anon/publishable; nunca service_role, password, secret API key ou token OAuth.
- Chave pública não substitui RLS. Todas as tabelas devem ter RLS ativo e políticas por utilizador autenticado.
- Não carregar dados reais de alunos, avaliações, saúde, NIF ou contactos até autenticação, RLS e política de privacidade serem validadas.

## Ficheiros preparados
- `js/supabase-config.example.js`: exemplo com placeholders, sem credenciais.
- `js/supabase-client.js`: inicializa cliente apenas quando configuração e SDK estão presentes; caso contrário mantém demo mode.
- `js/auth-layer.js`: repositório de autenticação com demo como padrão e implementação Supabase para sessão, login email/password, logout, reset de password, atualização de password e observação de estado de autenticação.
- `database/v8_students_schema.sql`: primeira tabela com trainer_id ligado a auth.users e políticas RLS por treinador. Executar apenas em backend V8 novo, depois de revisão.

## Configuração futura
1. Criar projeto Supabase independente para V8.
2. Em Authentication, configurar email/password e URL de redirecionamento para domínio de teste/publicação V8.
3. No SQL Editor do projeto V8, rever e aplicar `database/v8_students_schema.sql`. Não executar no projeto V7.
4. Copiar `js/supabase-config.example.js` para `js/supabase-config.js` (ficheiro local não versionado ou configuração de deployment segura) e preencher URL e chave pública do projeto V8.
5. Carregar Supabase JS v2 UMD, configuração e `js/supabase-client.js` antes de usar `auth-layer.js` como módulo.
6. O modo demo é o padrão; o módulo usa Supabase apenas quando o client bootstrap declara `mode: "supabase"` e `ready: true`.
7. O dashboard `index.html` chama o repositório Auth para login com email/password, restaurar sessão, logout e pedir reset de password. Quando o Supabase sinaliza `PASSWORD_RECOVERY`, a interface pede uma nova palavra-passe e chama `updateUser`. O dashboard carrega `js/supabase-config.js` e está configurado para autenticação real. É necessário existir uma conta Auth de treinador com perfil e testar o fluxo no browser.
8. Testar com duas contas de treinador: cada conta só pode ver/editar os próprios registos; testar logout, sessão expirada, recuperação de password, erros de rede e exportação/eliminação de dados.

## Adaptador de dados de alunos
- `js/shared-data.js` seleciona demo local ou Supabase com base em `JRV8Supabase.mode/ready`.
- A página `students.html` usa chamadas assíncronas ao repositório comum.
- Em Supabase, as operações usam `students`; obtêm o utilizador via Auth e não aceitam `trainer_id` vindo do browser/formulário.
- O adaptador está preparado em código, mas não testado com backend real. A configuração permanece demo até validação do SQL e RLS.

## Fluxos Auth implementados no dashboard\n- Login: valida email e palavra-passe através de `signInWithPassword` quando Supabase está configurado.\n- Sessão: consulta sessão inicial e acompanha eventos `SIGNED_IN`/`SIGNED_OUT`.\n- Logout: termina sessão Supabase antes de regressar ao ecrã de login.\n- Recuperação: pede reset por email e, após redirecionamento com evento `PASSWORD_RECOVERY`, solicita nova palavra-passe (mínimo 8 caracteres) e atualiza via Auth.\n- No modo demo, login apenas abre a pré-visualização local; recuperação de palavra-passe não simula envio de email.\n\n## Limitações atuais
- O scaffold não liga automaticamente os módulos existentes ao Supabase.
- O login do dashboard usa Supabase Auth quando o browser carrega a configuração real; ainda requer teste funcional no browser com uma conta válida.
- O módulo Auth foi preparado, mas não executado em browser nem validado com projeto remoto.
- As migrações para extensão da ficha de aluno e segurança foram aplicadas ao `jr-trainer-platform`; a V8 usa a tabela `public.students` existente, com campos adicionais compatíveis com o formulário.
- A V8 ainda não está publicada como aplicação live.

## Próxima implementação
Próximo passo: testar login, sessão/logout e recuperação de password em browser; validar CRUD de alunos e isolamento RLS. Os restantes módulos continuam em localStorage/demo.
