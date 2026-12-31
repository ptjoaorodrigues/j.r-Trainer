/**
 * J.R Trainer V8 — exemplo de configuração pública do cliente.
 * Copiar para supabase-config.js apenas depois de criar um projeto Supabase V8 próprio.
 * Nunca adicionar service_role key, passwords ou tokens OAuth a este ficheiro.
 */
window.JRV8Config = Object.freeze({
  mode: "demo", // alterar para "supabase" apenas com backend V8 pronto
  url: "https://YOUR-V8-PROJECT.supabase.co",
  anonKey: "YOUR_V8_PUBLIC_ANON_KEY"
});
