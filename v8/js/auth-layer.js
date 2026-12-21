/**
 * J.R Trainer V8 — auth repository.
 * Demo mode remains default. Real mode requires a dedicated V8 Supabase project,
 * the public anon/publishable key, SDK v2 and v8/js/supabase-client.js.
 * Never use service_role keys in browser code.
 */
const DEMO_SESSION_KEY = "jr-trainer-v8-demo-session";

function getSupabaseClient() {
  const bridge = window.JRV8Supabase;
  if (bridge?.mode === "supabase" && bridge.ready && bridge.client) return bridge.client;
  throw new Error("Supabase V8 não está configurado. A autenticação real está indisponível.");
}

function safeReadDemoSession() {
  try { return JSON.parse(sessionStorage.getItem(DEMO_SESSION_KEY) || "null"); }
  catch { return null; }
}

export const AUTH_MODE = () =>
  window.JRV8Supabase?.mode === "supabase" && window.JRV8Supabase?.ready ? "supabase" : "demo";

export const authRepository = {
  async getSession() {
    if (AUTH_MODE() === "supabase") {
      const { data, error } = await getSupabaseClient().auth.getSession();
      if (error) throw error;
      return data.session;
    }
    return safeReadDemoSession();
  },

  async signIn(email, password) {
    const normalizedEmail = String(email || "").trim().toLowerCase();
    if (!normalizedEmail || !normalizedEmail.includes("@")) {
      throw new Error("Introduz um endereço de email válido.");
    }
    if (AUTH_MODE() === "supabase") {
      if (!password) throw new Error("Introduz a palavra-passe.");
      const { data, error } = await getSupabaseClient().auth.signInWithPassword({
        email: normalizedEmail, password
      });
      if (error) throw error;
      return data.session;
    }
    // Demo only: this does not authenticate or validate a password.
    if (!password) throw new Error("Introduz uma palavra-passe fictícia para a demonstração.");
    const session = {
      mode: "demo",
      user: { id: "demo-trainer", email: normalizedEmail },
      created_at: new Date().toISOString()
    };
    sessionStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(session));
    return session;
  },

  async signOut() {
    if (AUTH_MODE() === "supabase") {
      const client = getSupabaseClient();
      // Clear this browser/device first; global revoke can fail on network and
      // must not prevent the local UI from returning to the credential screen.
      const { error } = await client.auth.signOut({ scope: "local" });
      if (error) throw error;
      const { data, error: checkError } = await client.auth.getSession();
      if (checkError) throw checkError;
      if (data?.session) throw new Error("A sessão local ainda está ativa. Atualiza a página e tenta novamente.");
      return true;
    }
    sessionStorage.removeItem(DEMO_SESSION_KEY);
    return true;
  },

  async requestPasswordReset(email, redirectTo) {
    const normalizedEmail = String(email || "").trim().toLowerCase();
    if (!normalizedEmail || !normalizedEmail.includes("@")) {
      throw new Error("Introduz um endereço de email válido.");
    }
    if (AUTH_MODE() !== "supabase") {
      throw new Error("A recuperação de palavra-passe requer autenticação Supabase V8 configurada.");
    }
    const options = redirectTo ? { redirectTo } : undefined;
    const { error } = await getSupabaseClient().auth.resetPasswordForEmail(normalizedEmail, options);
    if (error) throw error;
    return true;
  },

  async updatePassword(newPassword) {
    if (AUTH_MODE() !== "supabase") {
      throw new Error("A alteração de palavra-passe requer autenticação Supabase V8 configurada.");
    }
    if (typeof newPassword !== "string" || newPassword.length < 8) {
      throw new Error("A palavra-passe deve ter pelo menos 8 caracteres.");
    }
    const { data, error } = await getSupabaseClient().auth.updateUser({ password: newPassword });
    if (error) throw error;
    return data.user;
  },

  onAuthStateChange(callback) {
    if (AUTH_MODE() !== "supabase") return { unsubscribe() {} };
    const { data } = getSupabaseClient().auth.onAuthStateChange((event, session) => {
      callback?.(event, session);
    });
    return data.subscription;
  }
};

export function requireAuthenticatedSession(session) {
  if (!session?.user?.id) throw new Error("Sessão não iniciada. Entra novamente.");
  return session.user;
}
