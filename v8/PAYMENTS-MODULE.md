# Pagamentos V8 — protótipo e proposta de dados

Protótipo em payments.html: registos de valores por aluno fictício e mês, estado recebido/em dívida, data de pagamento e método. Mostra totais do mês selecionado e histórico; permite apagar e exportar JSON demo.

A tabela v8_payments é uma proposta SQL independente, com trainer_id/student_id, montante, mês de referência, estado, data e método, índices e RLS por treinador. Depende de v8_students existir. Aplicar apenas numa base Supabase exclusiva da V8, nunca na V7.

Ainda não existe cobrança automática, integração bancária, notificações, nem armazenamento cloud. O protótipo usa localStorage e dados fictícios. Próxima integração: autenticação real, CRUD cloud, validações e testes com contas de demonstração.
