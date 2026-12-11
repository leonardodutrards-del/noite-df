export const CANONICAL_APP_URL = 'https://www.noitedf.com.br';

/**
 * URL pública canônica para sitemap, robots e metadados.
 *
 * O fallback já era `www` em todo o código; a divergência vista ao vivo
 * (host sem `www`) só pode vir de NEXT_PUBLIC_APP_URL no ambiente. Por isso
 * qualquer variação do domínio oficial (http/https, com ou sem `www`) é
 * normalizada aqui, enquanto URLs de outros ambientes (preview, localhost)
 * são preservadas. Ainda assim, o ambiente deve declarar
 * NEXT_PUBLIC_APP_URL=https://www.noitedf.com.br, pois outras integrações
 * leem a variável diretamente.
 */
export function canonicalAppUrl(value: string | undefined = process.env.NEXT_PUBLIC_APP_URL): string {
  const configured = value?.trim().replace(/\/$/, '');
  if (!configured) return CANONICAL_APP_URL;
  if (/^https?:\/\/(www\.)?noitedf\.com\.br$/i.test(configured)) return CANONICAL_APP_URL;
  return configured;
}
