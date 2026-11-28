import { cn } from './cn';

// Clases completas (no armadas en runtime) para que Tailwind las detecte.
const WIDE: Record<number, string> = {
  1: '',
  2: 'min-[1100px]:grid-cols-2',
  3: 'min-[1100px]:grid-cols-3',
  4: 'min-[1100px]:grid-cols-4',
  5: 'min-[1100px]:grid-cols-5',
  6: 'min-[1100px]:grid-cols-6',
};
const MID: Record<number, string> = {
  1: '',
  2: 'min-[640px]:grid-cols-2',
  3: 'min-[640px]:grid-cols-3',
};

/** Cuántas columnas reparten `n` tarjetas en filas completas (o lo más parejas posible). */
export function balancedCount(n: number, max: number): number {
  if (n <= max) return Math.max(n, 1);
  for (let c = max; c > 1; c--) if (n % c === 0) return c;
  return Math.ceil(n / Math.ceil(n / max));
}

/**
 * Grilla sin filas a medio llenar: en vez de `auto-fit` (que con el
 * contenedor ancho dejaba, por ejemplo, 6 tarjetas arriba y 4 abajo), elige
 * la cantidad de columnas según cuántas tarjetas hay. 1 columna en celular,
 * 2 (o 3) en tablet y las columnas parejas desde 1100 px.
 *
 * `mid: 1` para tarjetas pesadas (planes, mockups) que no entran en tablet.
 */
export function balancedGrid(n: number, { max = 4, mid }: { max?: number; mid?: 1 | 2 | 3 } = {}): string {
  const wide = balancedCount(n, max);
  const tablet = mid ?? (n % 2 === 0 ? 2 : n % 3 === 0 && n > 3 ? 3 : n > 3 ? 2 : 1);
  return cn('grid grid-cols-1', MID[tablet], WIDE[wide]);
}
