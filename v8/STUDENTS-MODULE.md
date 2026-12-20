# V8 — Estrutura de dados própria: alunos

## Objetivo
Primeira migração de dados da V8, separada do projeto e das tabelas V7. Criar uma tabela própria `public.v8_students` no futuro projeto Supabase V8.

## Ficha
Identificação/contactos; contacto de emergência; objetivos e avaliação física; histórico de treino; observações de saúde/limitações (sensíveis); estado; serviço; local; duração; mensalidade; frequência; datas de início/reavaliação; disponibilidade e notas.

## Estado atual
- `students.html` usa agora `js/shared-data.js` e a API `JRV8Data.studentsRepository` para listar, criar, consultar, atualizar e eliminar fichas.
- A interface já não gere diretamente o `localStorage`; o acesso passa pela camada central.
- A persistência continua exclusivamente local no navegador. Isto é uma preparação de arquitetura, não uma ligação à cloud nem uma autenticação real.
- O esquema atual de aluno mantém o campo `name`, compatível com os módulos V8 que ainda associam por nome; a camada central disponibiliza IDs para a futura relação por UUID.

## Segurança antes de dados reais
- Criar projeto Supabase novo e exclusivo para V8 e confirmar URL/ID antes de executar SQL.
- Não executar no projeto `jr-trainer-v7`.
- Autenticação obrigatória; RLS restringe cada registo ao trainer_id autenticado.
- Dados de saúde e NIF são opcionais e devem ser minimizados; definir finalidade, consentimento/base legal, retenção, exportação e eliminação conforme RGPD.
- Não usar a página de demonstração com dados reais: guarda fichas apenas no armazenamento local do browser, sem backup, autenticação ou proteção adequada.

## Próxima integração
1. Criar projeto Supabase exclusivo V8.
2. Rever/aplicar migration SQL.
3. Implementar Auth e testar políticas RLS com utilizador real.
4. Substituir implementação demo de `studentsRepository` por operações Supabase, mantendo a API usada pela interface.
5. Testar criar/editar/apagar e validar isolamento de dados antes de inserir alunos reais.
6. Migrar os módulos restantes para associações por `student_id` em vez de nome livre.
