# Camada central de dados V8 (protótipo)

## Estado atual
O ficheiro `js/shared-data.js` é o ponto comum para ler/gravar as coleções demo, localizar fichas por nome ou UUID, preencher dropdowns de aluno, recuperar IDs em registos antigos e exportar o conjunto de dados demonstrativos.

O armazenamento continua no navegador (`localStorage`). Esta camada organiza o acesso, mas ainda não é um backend cloud nem uma camada de autenticação.

## API disponível
- `JRV8Data.students()`, `findStudent(name)`, `findStudentById(id)`
- `JRV8Data.repository(module)`: `list`, `get`, `add`, `update`, `remove`, `clear`, `saveAll`
- `JRV8Data.backfillStudentIds(module)`: preenche `student_id` em registos locais antigos quando encontra ficha correspondente pelo nome
- `JRV8Data.exportAllDemo()`: exporta fichas e coleções demo para objeto JSON
- `JRV8Data.studentOptions(select)`: preenche seletores a partir das fichas

Módulos catalogados: agenda, pagamentos, contratos, avaliações, acompanhamento de sessões, marcações, biblioteca de exercícios e planos.

## Próxima integração técnica
Migrar cada módulo gradualmente para `JRV8Data.repository(...)`, manter backup/export antes de alterações e depois substituir o adaptador local por Supabase numa V8 independente. Não misturar nem alterar a V7.

## Segurança
Não inserir alunos reais, NIF, contactos, dados de saúde, pagamentos ou credenciais neste protótipo. A camada ainda não oferece autenticação, controlo de acesso multiutilizador, encriptação do lado da aplicação ou sincronização remota.
