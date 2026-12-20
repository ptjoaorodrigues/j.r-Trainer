# Avaliação física e evolução — J.R Trainer V8

Protótipo assessment.html para avaliações demo por aluno e data, com peso, altura, medidas (cintura, anca, peito, braço, coxa), percentagem de gordura corporal opcional, objetivo e notas. Tem histórico por aluno, comparação simples da primeira com a avaliação mais recente e exportação JSON.

A diferença numérica é apenas descritiva; não interpreta resultados, não calcula estimativas clínicas e não substitui avaliação profissional. Os dados ficam em localStorage e devem ser fictícios.

SQL proposto para public.student_assessments com RLS por treinador. Aplicar apenas no backend separado da V8. Medidas e notas podem constituir dados pessoais sensíveis; antes de guardar dados reais será necessário definir acesso, consentimento, retenção, segurança e política de privacidade.
