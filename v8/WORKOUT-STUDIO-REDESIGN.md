# Workout Studio — Redesign V8

## Objetivo
Reformular a área de planos de treino para uma experiência clean premium (fundo claro/creme, verde escuro e detalhes discretos), simples no telemóvel e completa para treinador e aluno. A V7 permanece intocada.

## Decisões aprovadas
- Estilo C: clean com detalhes premium.
- Criador de planos com nome, aluno, objetivo, duração e frequência semanal.
- Dias de treino em separadores A/B/C/D e ação para adicionar dias.
- Biblioteca pesquisável com imagens, grupos musculares, equipamento, instruções e vídeo.
- Exercícios em cartões com ordem ajustável e campos: séries, repetições, carga, descanso e notas.
- Criação rápida e avançada.
- Duplicar plano, guardar como modelo e copiar um dia de treino.
- PDF do plano.
- Portal do aluno com consulta do plano e imagens.
- Modo interativo exercício a exercício: anterior/seguinte, registo de carga e repetições por série, voltar para corrigir.
- Temporizador de descanso ajustável por exercício, iniciar/pausar/terminar.
- Botão «Concluir treino» que grava a sessão realizada.
- Histórico por aluno com comparação de carga/repetições, evolução e regularidade.

## Estrutura proposta

### Treinador — Workout Studio
1. **Resumo**: planos ativos, últimos treinos concluídos e indicadores de evolução.
2. **Planos**: pesquisa, filtros por aluno/objetivo/estado; criar, editar, duplicar, arquivar e exportar.
3. **Editor de plano**: dados gerais + separadores dos dias; biblioteca em pesquisa/painel lateral; cartões de exercícios ordenáveis.
4. **Modelos**: planos-base reutilizáveis sem associação obrigatória a aluno.
5. **Histórico**: sessões concluídas, exercícios realizados, carga/repetições, notas e gráficos.

### Aluno — Portal
1. Ver apenas os planos atribuídos ao próprio aluno.
2. Escolher treino disponível e iniciar modo interativo.
3. Cada exercício mostra imagem, nome, instruções e parâmetros prescritos.
4. Registar carga e repetições realizadas em cada série; permitir editar antes de avançar.
5. Temporizador de descanso configurável, com iniciar/pausar/terminar.
6. Resumo final com exercícios, séries, repetições, cargas e duração; botão «Concluir treino».
7. Guardar registo e mostrar histórico pessoal.

## Modelo de dados a implementar
- **workout_plans**: treinador, aluno opcional (modelo), nome, objetivo, duração, frequência, estado, notas, datas.
- **workout_plan_days**: plano, código/nome do dia (A/B/C…), ordem.
- **workout_exercises**: biblioteca do treinador, nome, grupo muscular, equipamento, imagem, instruções, vídeo.
- **workout_plan_items**: dia, exercício, ordem, séries prescritas, reps, carga, descanso, tempo, método e notas.
- **workout_sessions**: plano/aluno, data de início/fim, estado e resumo.
- **workout_session_items**: exercício da sessão, ordem e notas.
- **workout_set_logs**: série, carga e reps reais, concluída, timestamp.

## Regras de segurança e integridade
- Todas as tabelas com RLS e relação explícita treinador-aluno.
- Treinador só consulta e modifica os seus planos, biblioteca e registos.
- Aluno só consulta planos atribuídos e grava/consulta os próprios treinos concluídos.
- Não alterar nem reutilizar dados da V7.
- Não aplicar migrations automaticamente ao Supabase: primeiro validar SQL, dependências e policies; depois apresentar ao treinador para executar/autorizar.
- Manter os dados existentes de planos e exercícios; a migração/compatibilidade deve ser planeada antes de substituir a página atual.

## Fases de implementação
1. UI e fluxo responsivo isolado, sem afetar páginas atuais.
2. Integração com biblioteca e fichas reais de alunos.
3. Modelo Supabase e políticas RLS; migration validada antes de aplicação.
4. Editor persistente, modelos, duplicação e PDF.
5. Portal do aluno e modo interativo.
6. Histórico, gráficos e testes com conta treinador/aluno e Safari/iPhone.

## Critérios de teste
- Criar, editar, duplicar e arquivar plano.
- Adicionar/remover/reordenar exercícios e dias.
- Validar aluno correto e dados persistidos após refresh/Safari.
- Aluno não vê plano de outro aluno nem dados de outro treinador.
- Registo por série, temporizador, concluir treino e histórico sem duplicar sessões.
- V7 e módulos V8 atuais permanecem funcionais.
