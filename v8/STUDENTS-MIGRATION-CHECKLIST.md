# J.R Trainer V8 — checklist seguro de migração e validação de alunos

**Estado:** preparação e validação documental; ainda não existe projeto Supabase V8 real configurado, nem migração de dados executada. V7 permanece independente e intocada.

## Regra de segurança
- Não importar fichas reais enquanto Auth e RLS não forem testados.
- Nunca ligar V8 ao projeto, URL ou chaves de V7.
- Não colocar chave service_role, passwords, tokens ou dados pessoais no GitHub.
- A demo usa localStorage do browser: é apenas para dados fictícios e pode perder-se ao limpar o browser/dispositivo.

## Antes de migrar
1. Confirmar no painel que o projeto Supabase é novo e dedicado à V8.
2. Ativar email/password no Supabase Auth e definir URL de redirecionamento para V8.
3. Rever o esquema `database/v8_students_schema.sql` e aplicar apenas nesse projeto novo.
4. Confirmar RLS ativo e políticas SELECT/INSERT/UPDATE/DELETE por `trainer_id = auth.uid()`.
5. Configurar a V8 com a URL e chave pública/anon desse projeto, sem secrets.
6. Usar duas contas de teste diferentes e apenas fichas fictícias.

## Testes obrigatórios de isolamento
- Conta A cria ficha fictícia e consegue listá-la, abrir, editar e apagar.
- Conta B não vê nem consegue ler/editar/apagar a ficha da Conta A.
- Conta B não consegue inserir ficha com `trainer_id` da Conta A (o cliente define trainer_id a partir da sessão).
- Sem sessão, listagem/criação/edição devem falhar com mensagem clara; não devem cair silenciosamente para demo.
- Logout termina a sessão e impede acesso ao conteúdo Supabase.
- Sessão expirada e erro de rede mostram aviso e não criam registos locais duplicados.
- Testar nomes com acentos, campos opcionais vazios, números e durações 30/45/60.
- Confirmar que apagar ficha não elimina por acidente sessões/pagamentos associados; rever as relações e regras de cascata antes de ligar módulos.

## Preflight SQL
Executar `database/v8_students_preflight.sql` no SQL Editor do projeto V8 depois de aplicar o esquema. É somente leitura e apresenta:
- confirmação da tabela e RLS;
- políticas existentes;
- constraints e FK;
- índices;
- registos sem dono Auth (se existirem);
- nomes duplicados por treinador (alerta para revisão).

**Não considerar aprovado só porque o SQL correu:** verificar os resultados e executar os testes com duas contas.

## Exportação / migração
- Primeiro exportar a demo V8 através da função de exportação da camada central, guardar o ficheiro local em lugar privado e rever o conteúdo.
- A exportação atual é de demonstração e não é uma ferramenta de importação cloud; ainda não há migração automática nem deduplicação garantida.
- Não importar JSON completo diretamente para a tabela: a estrutura local e a tabela SQL não têm todos os campos com o mesmo nome/formato.
- Quando Auth/RLS forem aprovados, criar um importador explícito com pré-visualização, validação, contagem, relatório de erros e confirmação final; mapear campos e gerar novo `trainer_id` pela sessão autenticada.
- Antes de importação real, confirmar base legal/consentimento, minimização de dados, retenção e mecanismo de exportação/apagamento RGPD.

## Resultado / bloqueios atuais
- O adaptador de alunos está preparado para Supabase, mas ainda não testado num backend remoto.
- O login do dashboard continua demo até configuração e integração efetiva.
- O script preflight foi criado mas não executado contra uma base real.
- Não foi feita migração nem alteração de base de dados.
- V8 continua branch de desenvolvimento, não publicação live.
