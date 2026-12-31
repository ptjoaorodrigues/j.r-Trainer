# J.R Trainer V8 — módulo Agenda

## Criado nesta etapa
- `agenda.html`: protótipo semanal responsivo.
- Criar sessão com nome fictício, data, hora, duração (30/45/60), local e objetivo.
- Ver sessões por dia, ordenar por hora e apagar sessão.
- Exportar dados demonstrativos em JSON e limpar protótipo.
- `database/v8_sessions_schema.sql`: proposta de tabela com trainer_id, student_id, data/hora, duração, local, objetivo, estado e notas, índices e RLS.

## Locais permitidos
1. VivaGym Parque das Nações
2. VivaGym Marquês de Pombal
3. Outdoor
4. Privado

## Estado / limites
O protótipo usa localStorage e não consulta a ficha de aluno existente, não deteta conflitos de horários, não sincroniza Google Calendar nem envia WhatsApp. Não é uma agenda operacional e não deve conter dados reais.
O schema SQL exige que `v8_students` já exista e seja revisto. Aplicar apenas num projeto Supabase dedicado à V8, nunca na V7.

## Próxima integração
- ligar a lista de alunos ao seletor por ID, sem duplicar nomes;
- validar conflitos de horário por treinador;
- integrar autenticação Supabase e RLS;
- implementar CRUD cloud e estados de sessão;
- testar em duas contas fictícias antes de publicar.
