# Marcações e mensagens — J.R Trainer V8

Protótipo em bookings.html: horários demo por aluno, data, hora e local; seleção de um aluno para preparar texto semanal, copiar mensagem e abrir WhatsApp com mensagem pré-preenchida. O envio é sempre manual, depois de revisão.

Não lê ainda os horários da Agenda V8 nem as fichas de alunos; usa apenas dados demo guardados no browser. O campo telefone não está disponível nesta versão, pelo que o botão abre WhatsApp com texto sem destinatário específico.

SQL proposto em v8_booking_messages guarda rascunhos por treinador/aluno/semana, com RLS. Aplicar apenas em backend próprio V8 e após revisão. Não existe envio automático WhatsApp: isso exigiria integração autorizada com WhatsApp Business Platform e configuração adicional.
