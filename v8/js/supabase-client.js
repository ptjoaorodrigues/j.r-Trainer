/**
 * J.R Trainer V8 — client bootstrap.
 * Fail-closed: mantém demo mode se faltar config/SDK; nunca usa credenciais V7.
 * Carregar supabase-js v2 UMD antes deste módulo e supabase-config.js antes deste.
 */
(function () {
  const config = window.JRV8Config || {};
  const configured = config.mode === "supabase" &&
    typeof config.url === "string" && config.url.startsWith("https://") &&
    !config.url.includes("YOUR-V8-PROJECT") &&
    typeof config.anonKey === "string" && config.anonKey.length > 20 &&
    !config.anonKey.includes("YOUR_V8_PUBLIC");

  if (!configured) {
    window.JRV8Supabase = Object.freeze({
      mode: "demo",
      client: null,
      ready: false,
      reason: "Configuração V8 própria ainda não preenchida."
    });
    console.info("[J.R Trainer V8] Demo mode: Supabase não configurado.");
    return;
  }

  if (!window.supabase?.createClient) {
    window.JRV8Supabase = Object.freeze({
      mode: "demo",
      client: null,
      ready: false,
      reason: "Biblioteca Supabase JS v2 não carregada."
    });
    console.error("[J.R Trainer V8] Supabase SDK em falta. Mantido demo mode.");
    return;
  }

  try {
    // Chave de sessão comum entre as páginas V8.
    const storageKey = "jr-v8-auth-xfydklqnjvetunhjngff";
    // Migra a sessão existente do storageKey padrão do Supabase sem a apagar.
    // A mudança anterior para uma chave explícita podia deixar a sessão antiga invisível.
    const legacyKey = "sb-xfydklqnjvetunhjngff-auth-token";
    try {
      if (!window.localStorage.getItem(storageKey)) {
        const legacySession = window.localStorage.getItem(legacyKey);
        if (legacySession) window.localStorage.setItem(storageKey, legacySession);
      }
    } catch (storageError) {
      console.warn("[J.R Trainer V8] Não foi possível migrar a sessão local:", storageError);
    }
    const client = window.supabase.createClient(config.url, config.anonKey, {
      auth: {
        storage: window.localStorage,
        storageKey,
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        flowType: "pkce"
      }
    });
    window.JRV8Supabase = Object.freeze({
      mode: "supabase",
      client,
      ready: true,
      reason: null
    });
    console.info("[J.R Trainer V8] Cliente Supabase V8 inicializado.");
  } catch (error) {
    window.JRV8Supabase = Object.freeze({
      mode: "demo",
      client: null,
      ready: false,
      reason: "Falha segura ao inicializar o cliente."
    });
    console.error("[J.R Trainer V8] Inicialização falhou; não ativar dados remotos.", error);
  }
})();
