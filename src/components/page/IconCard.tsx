import React from 'react';
import Icon from '../ui/Icon';
import SpotlightCard from '../ui/SpotlightCard';
import type { IconCard as IconCardData } from '../../constants/services';
import { cn } from '../../lib/cn';

/** Tarjeta con ícono, título y bajada (con la luz que sigue al cursor). */
const IconCard: React.FC<{ item: IconCardData; compact?: boolean; className?: string }> = ({ item, compact, className }) => (
  <SpotlightCard className={cn('h-full', className ?? 'p-[clamp(24px,2.2vw,40px)]')}>
    <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/35 bg-accent/15 text-accent">
      <Icon name={item.icon} size={26} />
    </span>
    <h3 className={compact ? 'mt-5 text-[clamp(20px,1.5vw,28px)] font-extrabold leading-tight text-content' : 'mt-5 font-extrabold text-content'}>
      {item.title}
    </h3>
    <p className="mt-3 text-[clamp(16px,1.1vw,19px)] leading-relaxed text-content-muted">{item.description}</p>
  </SpotlightCard>
);

export default IconCard;
