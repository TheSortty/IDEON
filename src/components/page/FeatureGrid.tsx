import React, { useEffect, useRef, useState } from 'react';
import Icon from '../ui/Icon';
import type { Feature } from '../../constants/services';
import { balancedGrid } from '../../lib/grid';
import { cn } from '../../lib/cn';

const STEP_MS = 1080;

/**
 * Grilla de "qué incluye" (recurso B): mientras está en pantalla, las
 * tarjetas se encienden de a una, en orden, como en el diseño de Celeste.
 * El intervalo solo corre con la grilla visible y se apaga con "reducir
 * movimiento". Además conserva la luz del hover de las demás tarjetas.
 */
const FeatureGrid: React.FC<{ items: readonly Feature[] }> = ({ items }) => {
  const ref = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer: ReturnType<typeof setInterval> | null = null;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && timer === null) {
          timer = setInterval(() => setActive((i) => (i + 1) % items.length), STEP_MS);
        } else if (!entry.isIntersecting && timer !== null) {
          clearInterval(timer);
          timer = null;
          setActive(-1);
        }
      },
      { rootMargin: '-10% 0px -10% 0px' },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timer !== null) clearInterval(timer);
    };
  }, [items.length]);

  return (
    <ul ref={ref} className={cn(balancedGrid(items.length, { max: 5 }), 'm-0 list-none gap-3 p-0')}>
      {items.map((item, i) => (
        <li
          key={item.label}
          data-active={active === i ? 'true' : 'false'}
          className="feat-card glass flex items-center gap-4 rounded-2xl px-[clamp(18px,1.4vw,26px)] py-[clamp(16px,1.3vw,24px)] text-[clamp(16px,1.15vw,20px)] font-semibold leading-snug text-content transition-[transform,border-color,background-color,box-shadow] duration-long ease-emphasis"
        >
          <span className="feat-ico flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[11px] border border-accent/35 bg-accent/15 text-accent transition-[transform,background-color,box-shadow] duration-long ease-emphasis">
            <Icon name={item.icon} size={20} />
          </span>
          {item.label}
        </li>
      ))}
    </ul>
  );
};

export default FeatureGrid;
