# J.R Trainer V8 — Desenvolvimento independente

## Objetivo
Construir a V8 como aplicação nova, sem dependência do código, autenticação, tabelas ou dados da V7. A V7 permanece estável e não deve ser alterada durante o desenvolvimento.

## Regras de isolamento
- Desenvolver apenas nesta branch `develop/v8` e no diretório `v8/`.
- Não publicar V8 nem alterar o workflow/URL da V7 antes de revisão e testes explícitos.
- Não reutilizar credenciais, tokens ou chaves secretas da V7 no código.
- A futura V8 deve ter configuração própria de backend e autenticação. Até existir backend separado, usar apenas dados fictícios e protótipos locais.
- Não copiar a aplicação V7 como base funcional; definir arquitetura e código novos.

## Referências de preservação V7
- Código de segurança V7: branch `backup/v7-stable-google-calendar-2026-12-20`.
- Dados de tabelas exportados em 20/12/2026: arquivo JSON de backup guardado fora do repositório.
- Supabase V7 e respetiva configuração/auth não estão integralmente incluídos no backup de dados JSON. Antes de qualquer migração ou alteração de produção, documentar/exportar schema SQL, políticas RLS, funções, triggers, Edge Functions e configuração necessária sem expor segredos.

## Fases propostas
1. Inventário e backup técnico V7.
2. Definir arquitetura e modelo de dados V8.
3. Criar UI e módulos novos com dados de teste.
4. Preparar backend V8 independente quando houver projeto/ambiente disponível.
5. Testes, revisão de segurança e validação do utilizador.
6. Publicação separada, sem substituir V7 até aprovação.
