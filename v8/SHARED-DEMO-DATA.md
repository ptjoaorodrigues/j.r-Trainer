# Dados demo partilhados — V8

Foi criado `js/shared-data.js` com funções comuns para consultar a ficha de alunos (localStorage key `jr_v8_students_demo`) e ler/gravar as coleções demo dos módulos.

Os campos de aluno nos módulos de agenda, pagamentos, contratos, avaliações, acompanhamento de sessões e marcações passam a ser listas com os nomes existentes na ficha de aluno. Para usar um aluno, cria primeiro a sua ficha em Alunos.

Limitações:
- armazenamento apenas no mesmo navegador/dispositivo; sem Supabase/backend, login real ou sincronização multi-dispositivo;
- cada módulo mantém a sua coleção própria de registos; este passo partilha o catálogo de alunos, não cria ainda relações completas por UUID entre todos os registos;
- módulos podem usar diferentes chaves localStorage, e não há migração automática de dados antigos;
- não usar informação pessoal/saúde real neste protótipo.
