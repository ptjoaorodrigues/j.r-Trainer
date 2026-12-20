# Relações por UUID de aluno — V8

Os seis módulos demo agora gravam `student_id` além do nome, resolvendo o ID da ficha de aluno existente no catálogo comum `jr_v8_students_demo`. A ficha tem UUID próprio e os registos ficam identificados por esse UUID no armazenamento local. O nome continua presente para leitura/apresentação.

Módulos atualizados: agenda, pagamentos, contratos, avaliações, acompanhamento de sessões e marcações.

## SQL futuro
O ficheiro `database/v8_student_relationships_migration.sql` propõe colunas FK para as tabelas SQL V8 e índices. É uma proposta para backend V8 separado, não foi aplicada. Antes de executar, confirmar os nomes reais das tabelas criadas e aplicar apenas depois de `v8_students`.

## Limitações
- localStorage, sem sincronização cloud ou migração automática de registos antigos sem ID;
- relações UUID só são gravadas quando o nome selecionado corresponde a uma ficha existente;
- ainda não existe interface de exclusão referencial/relatórios unificados;
- não usar dados pessoais ou de saúde reais neste protótipo.
