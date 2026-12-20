# Planos de treino e biblioteca de exercícios — V8

## Protótipo
- `training.html` cria exercícios demonstrativos com nome, grupo muscular, equipamento, instruções e URL de vídeo opcional.
- Permite criar plano com nome, aluno fictício, objetivo, frequência semanal e selecionar exercícios da biblioteca.
- Lista e elimina exercícios e planos; dados persistem apenas no localStorage deste navegador.

## Modelo SQL proposto
- `v8_exercises`: biblioteca privada por treinador, descrição técnica e URL de vídeo.
- `v8_training_plans`: plano associado ao aluno, objetivo, frequência e estado.
- `v8_training_plan_exercises`: exercícios por plano, ordem, séries, repetições, carga, descanso e notas.
- Índices e RLS para isolar os registos por treinador.

## Limites e próximos passos
Protótipo não tem Supabase, seleção ligada à ficha real, PDF, vídeo alojado, acompanhamento do aluno nem registo de execução. Usa dados fictícios. O SQL depende de `v8_students` e deve ser aplicado apenas numa base Supabase exclusiva da V8, nunca na V7. Antes da ligação real, rever constraints, permissões e testar com duas contas.
