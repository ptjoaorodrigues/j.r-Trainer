# J.R Trainer V9

## Estado
V9 é publicada em pré-visualização separada em `/v9-test/`. A V8 continua disponível em `/v8-test/` e não é alterada por este workflow.

## Backend e dados
- A V9 usa, nesta fase, o mesmo projeto Supabase da V8: `xfydklqnjvetunhjngff`.
- Portanto, V8 e V9 podem consultar e alterar os mesmos registos, sujeitos às políticas RLS da conta autenticada.
- Não foram criadas tabelas nem executadas migrações nesta preparação.
- Não introduzir dados de produção na V9 até confirmar os fluxos principais e a compatibilidade dos módulos com o schema atual.
- A chave publishable/anon existente está no ficheiro público de configuração; nunca colocar uma chave `service_role` no browser.

## Regras de desenvolvimento
- Desenvolver apenas na branch `develop/v9` e dentro de `v9/`.
- Não alterar `develop/v8`, o backup da V8 ou a publicação `/v8-test/`.
- Publicar V9 em `/v9-test/` através do workflow `.github/workflows/v9-preview-pages.yml`.
- Manter o backend partilhado até existir autorização explícita e um plano de migração/isolamento de dados.

## Verificação antes de utilização diária
1. Confirmar login e logout com a conta do treinador.
2. Confirmar carregamento de alunos e agenda.
3. Criar e editar um registo de teste, verificar persistência e confirmar que não duplica.
4. Verificar pagamentos, marcações e sessões.
5. Validar criação/edição de plano e exportação PDF em Safari iPhone e Android.
6. Só depois usar V9 como interface diária; manter V8 disponível como alternativa.

## Endereços
- V9: https://ptjoaorodrigues.github.io/j.r-Trainer/v9-test/
- V8: https://ptjoaorodrigues.github.io/j.r-Trainer/v8-test/
