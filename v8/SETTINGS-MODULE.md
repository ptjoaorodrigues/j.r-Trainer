# Configurações V8

Página `settings.html` com protótipo de perfil do treinador, nome e subtítulo da aplicação, preview do logótipo, cor principal e de destaque, idioma, duração habitual, formato de data, tema, tamanho de texto e local preferido. Guarda/recarrega em localStorage e exporta JSON.

Limitações: não sincroniza entre dispositivos, não muda automaticamente todos os módulos, e tema escuro/automático são preferências guardadas ainda sem aplicação global. Não inclui autenticação nem segredos.

SQL proposto para `v8_trainer_settings`, com RLS para o utilizador autenticado gerir apenas a própria configuração. Aplicar apenas no backend separado da V8.
