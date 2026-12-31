# Lembretes e notificações — J.R Trainer V8

Protótipo reminders.html com lembretes demo de sessão, pagamento, contrato, aniversário e outros. Permite título, aluno fictício, data/hora, antecedência, notas, filtros, indicadores de data e exportação JSON.

Os alertas só aparecem ao abrir a página; não existem push notifications, emails, SMS, background scheduler ou integração com módulos. O protótipo guarda dados no localStorage.

SQL proposto para v8_reminders com RLS por treinador. Aplicar apenas no backend separado da V8. Notificações automáticas exigirão backend/Edge Function, agendamento e canais de envio devidamente configurados e consentidos.
