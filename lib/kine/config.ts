/** Secretos de Nexus Kine que van en Vercel (nunca en el código). */
export interface KineConfig {
  /** Firma las sesiones del panel y los links de descarga. */
  secret: string;
  /** Clave para entrar al panel. */
  panelPassword: string;
  /** Clave privada (base64, PKCS#8) que firma las licencias de cada equipo. */
  licensePrivateKey: string;
}

/** null si falta alguno: las páginas avisan que el sistema todavía no está listo. */
export function readConfig(env: NodeJS.ProcessEnv = process.env): KineConfig | null {
  const secret = env.KINE_SECRETO ?? "";
  const panelPassword = env.KINE_PANEL_CLAVE ?? "";
  const licensePrivateKey = env.KINE_LICENCIA_CLAVE_PRIVADA ?? "";
  if (secret.length < 32 || panelPassword.length < 10 || licensePrivateKey.length < 100) return null;
  return { secret, panelPassword, licensePrivateKey };
}
