/**
 * J.R Trainer V8 — authentication scaffold.
 * UI-independent contract; demo mode only until a dedicated V8 Supabase
 * project is configured. Never place service-role or OAuth secrets here.
 */
export const AUTH_MODE = "demo";

const SESSION_KEY = "jr-trainer-v8-demo-session";

function safeReadSession() {
  try {
    return JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
  } catch {
    return null;
  }
}

export const authRepository = {
  async getSession() {
    if (AUTH_MODE !== "demo") {
      throw new Error("A autenticação real ainda não está configurada.");
    }
    return safeReadSession();
  },

  async signInDemo(email) {
    if (AUTH_MODE !== "demo") {
      throw new Error("O login de demonstração está desativado.");
    }
    const normalizedEmail = String(email || "").trim().toLowerCase();
    if (!normalizedEmail || !normalizedEmail.includes("@")) {
      throw new Error("Introduz um endereço de email válido.");
    }
    const session = {
      mode: "demo",
      user: { id: "demo-trainer", email: normalizedEmail },
      created_at: new Date().toISOString()
    };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
  },

  async signOut() {
    sessionStorage.removeItem(SESSION_KEY);
    return true;
  },

  async requestPasswordReset(email) {
    if (AUTH_MODE !== "supabase") {
      throw new Error(
        "A recuperação de palavra-passe só estará disponível quando a autenticação Supabase da V8 for configurada."
      );
    }
    // Real implementation will call Supabase Auth resetPasswordForEmail.
    throw new Error("Configuração Supabase ainda incompleta.");
  }
};

export function requireAuthenticatedSession(session) {
  if (!session?.user?.id) {
    throw new Error("Sessão não iniciada. Entra novamente.");
  }
  return session.user;
}
