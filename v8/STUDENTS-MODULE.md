# V8 — Estrutura de dados própria: alunos

## Objetivo
Primeira migração de dados da V8, separada do projeto e das tabelas V7. Criar uma tabela própria `public.v8_students` no futuro projeto Supabase V8.

## Ficha
Identificação/contactos; contacto de emergência; objetivos e avaliação física; histórico de treino; observações de saúde/limitações (sensíveis); estado; serviço; local; duração; mensalidade; frequência; datas de início/reavaliação; disponibilidade e notas.

## Segurança antes de dados reais
- Criar projeto Supabase novo para V8 e confirmar URL/ID antes de executar SQL.
- Não executar no projeto `jr-trainer-v7`.
- Autenticação obrigatória; RLS restringe cada registo ao trainer_id autenticado.
- Dados de saúde e NIF são opcionais e devem ser minimizados; definir finalidade, consentimento/base legal, retenção, exportação e eliminação conforme RGPD.
- Não usar a página de demonstração com dados reais: guarda fichas apenas no armazenamento local do browser, sem backup, autenticação ou proteção adequada.

## Protótipo
`students.html` demonstra lista, pesquisa, criar, editar e apagar fichas no armazenamento local do browser. É apenas protótipo funcional local, ainda não integrado com Supabase V8.

## Próxima integração
1. Criar projeto Supabase exclusivo V8.
2. Rever/aplicar migration SQL.
3. Implementar Auth e testar políticas RLS com utilizador real.
4. Substituir armazenamento local por operações Supabase; nunca expor service-role key no frontend.
5. Testar criar/editar/apagar e validar isolamento de dados antes de inserir alunos reais.
