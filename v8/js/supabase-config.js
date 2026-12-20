/** J.R Trainer V8 — public client configuration for existing jr-trainer-platform backend.
 * Only the publishable/anon key belongs in browser code. Never add service_role secrets.
 * Shared backend with V7? No: V7 remains on its own Supabase project.
 */
window.JRV8Config = Object.freeze({
  mode: "supabase",
  url: "https://xfydklqnjvetunhjngff.supabase.co",
  anonKey: "sb_publishable_h72lX8tmmNcI7UzmETQLQQ_NoLrRp-H"
});
