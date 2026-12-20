# Preparar ligação Supabase própria — J.R Trainer V8

**Estado:** scaffold preparado; não existe ainda ligação real nem projeto Supabase V8 configurado. A V8 continua em demonstração/localStorage. A V7 não é usada nem alterada.

## Segurança antes de ligar
- Criar um projeto Supabase novo e exclusivo para V8.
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
7. O dashboard `index.html` chama o repositório Auth para login com email/password, restaurar sessão, logout e pedir reset de password. Quando o Supabase sinaliza `PASSWORD_RECOVERY`, a interface pede uma nova palavra-passe e chama `updateUser`. O ficheiro de configuração atualmente carregado é o exemplo em modo demo, por isso não autentica contas reais.
8. Testar com duas contas de treinador: cada conta só pode ver/editar os próprios registos; testar logout, sessão expirada, recuperação de password, erros de rede e exportação/eliminação de dados.

## Adaptador de dados de alunos
- `js/shared-data.js` seleciona demo local ou Supabase com base em `JRV8Supabase.mode/ready`.
- A página `students.html` usa chamadas assíncronas ao repositório comum.
- Em Supabase, as operações usam `v8_students`; obtêm o utilizador via Auth e não aceitam `trainer_id` vindo do browser/formulário.
- O adaptador está preparado em código, mas não testado com backend real. A configuração permanece demo até validação do SQL e RLS.

## Fluxos Auth implementados no dashboard\n- Login: valida email e palavra-passe através de `signInWithPassword` quando Supabase está configurado.\n- Sessão: consulta sessão inicial e acompanha eventos `SIGNED_IN`/`SIGNED_OUT`.\n- Logout: termina sessão Supabase antes de regressar ao ecrã de login.\n- Recuperação: pede reset por email e, após redirecionamento com evento `PASSWORD_RECOVERY`, solicita nova palavra-passe (mínimo 8 caracteres) e atualiza via Auth.\n- No modo demo, login apenas abre a pré-visualização local; recuperação de palavra-passe não simula envio de email.\n\n## Limitações atuais
- O scaffold não liga automaticamente os módulos existentes ao Supabase.
- O login no dashboard V8 atual continua a ser demonstração de interface, não autenticação real.
- O módulo Auth foi preparado, mas não executado em browser nem validado com projeto remoto.
- O SQL é proposta inicial e ainda não foi aplicado nem auditado num projeto V8.
- A V8 ainda não está publicada como aplicação live.

## Próxima implementação
Depois de existir backend V8 próprio: ligar o formulário de login/logout ao módulo Auth e testar autenticação, sessão e isolamento de dados, começando por alunos antes de migrar os outros módulos.
