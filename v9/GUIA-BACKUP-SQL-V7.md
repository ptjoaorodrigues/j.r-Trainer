# Backup SQL completo da V7 — guia seguro

Data: 20-12-2026
Projeto: jr-trainer-v7
Project ref: ejhxlcaockjxcqjmvbqc

## Limites
O inventário técnico existente não é um dump restaurável. O Supabase CLI é necessário para gerar os ficheiros SQL oficiais. Não consigo descarregar diretamente um dump do PostgreSQL sem a password da base de dados / connection string privada.

## Preparação
1. No Mac, instalar Docker Desktop e Supabase CLI. Guia oficial: https://supabase.com/docs/guides/platform/migrating-within-supabase/backup-restore
2. Abrir o Dashboard da V7 e clicar em **Connect** para obter a connection string.
3. Se necessário, em **Project Settings > Database**, redefinir a password da base de dados. Não partilhar password no ChatGPT nem no GitHub.
4. Guardar a connection string temporariamente num gestor de passwords ou terminal privado; nunca num ficheiro versionado.

## Comandos de dump (terminal local)
Substituir [CONNECTION_STRING] pela connection string real. Executar numa pasta privada de backups, fora do repositório Git.

```bash
supabase db dump --remote='[CONNECTION_STRING]' -f roles.sql --role-only
supabase db dump --remote='[CONNECTION_STRING]' -f schema.sql
supabase db dump --remote='[CONNECTION_STRING]' -f data.sql --use-copy --data-only -x "storage.buckets_vectors" -x "storage.vector_indexes"
```

Estes comandos geram roles, schema e dados Postgres. O CLI exclui esquemas geridos pelo Supabase (como auth e storage) e não substitui backup dos ficheiros Storage nem exportação de utilizadores/configuração Auth. Os SQL podem conter dados privados: proteger os ficheiros.

## Guardar
- Guardar os três ficheiros num diretório privado e encriptado, por exemplo disco externo protegido.
- Não enviar SQL com dados pessoais para GitHub público.
- Manter o JSON app-data já exportado como backup separado e privado.

## Complementos necessários
- Exportar/documentar Auth users e configurações Auth no Dashboard; nunca copiar passwords.
- Verificar Storage buckets e descarregar objetos, se existirem.
- Guardar código-fonte das Edge Functions localmente, sem tokens.
- Registar nomes dos secrets e as funções que os usam; reconfigurar os valores manualmente no destino, sem os publicar.
- Guardar configuração OAuth Google e redirect URIs sem incluir token OAuth ativo.

## Checklist
- [ ] roles.sql criado e não vazio
- [ ] schema.sql criado e não vazio
- [ ] data.sql criado e não vazio
- [ ] SQL guardados fora do GitHub e encriptados
- [ ] JSON app-data guardado separadamente
- [ ] Auth / Storage / Edge Functions / secrets inventariados
- [ ] Nenhum SQL foi restaurado ou aplicado a projeto (exportação apenas)

## Documentação oficial
- Backups: https://supabase.com/docs/guides/platform/backups
- Backup/restore CLI: https://supabase.com/docs/guides/platform/migrating-within-supabase/backup-restore
- CLI db dump: https://supabase.com/docs/reference/cli/supabase-db-dump
- Edge Function secrets: https://supabase.com/docs/guides/functions/secrets