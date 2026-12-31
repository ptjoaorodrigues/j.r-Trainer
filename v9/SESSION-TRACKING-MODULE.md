# Acompanhamento de sessões — J.R Trainer V8

O protótipo sessions-tracking.html permite criar sessões demo por aluno, data, hora, duração (30/45/60), estado (agendada, realizada, falta, cancelada), total de pacote e notas. Tem filtro por aluno, histórico, resumo e exportação JSON.

O indicador de sessões restantes é apenas estimativo: total de pacote menos sessões marcadas como realizadas. Não trata reposições, renovação de pacotes, pagamentos nem alterações retroativas. Dados ficam no browser em localStorage e não devem ser dados reais.

O SQL propõe a tabela v8_session_tracking com RLS por treinador. Aplicar apenas no backend separado da V8, após revisão. Não altera V7 e não se liga ainda à agenda nem às fichas.
