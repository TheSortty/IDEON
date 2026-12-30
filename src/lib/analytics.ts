// Único punto de contacto con las etiquetas de medición (ver
// docs/pendiente-medicion-pixel-ga4.md). Los componentes nunca llaman a fbq
// directo. El snippet del Pixel de Meta vive en index.html.

type Fbq = (...args: unknown[]) => void;

function fbq(...args: unknown[]): void {
  if (typeof window === 'undefined') return;
  const f = (window as unknown as { fbq?: Fbq }).fbq;
  if (typeof f === 'function') f(...args);
}

/** PageView de una navegación interna (React Router no recarga la página). */
export function trackPageView(): void {
  fbq('track', 'PageView');
}
