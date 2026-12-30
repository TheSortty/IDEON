import React from 'react';
import Reveal from '../ui/Reveal';
import { Etiqueta, Rayita } from '../ui/SectionLabel';

interface CtaBandProps {
  /** Etiqueta del manual arriba del título (opcional). */
  label?: string;
  title: string;
  text?: string;
  children: React.ReactNode;
  id?: string;
  className?: string;
}

/**
 * Franja de llamado a la acción (fondo oscuro de marca con luces magenta y
 * azul). Es oscura en los dos temas: el texto va siempre en los claros de
 * la marca.
 */
const CtaBand: React.FC<CtaBandProps> = ({ label, title, text, children, id, className = 'pb-10 pt-6' }) => (
  <section id={id} className={className}>
    <div className="container-site">
      <Reveal className="cta-band relative flex flex-col items-center gap-[clamp(20px,2vw,32px)] overflow-hidden rounded-[18px] border border-brand-text-primary/15 px-6 py-[clamp(48px,7vw,120px)] text-center">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-[140px] left-1/2 -ml-[230px] h-[460px] w-[460px] animate-orb rounded-full bg-brand-primary opacity-[0.22] blur-[90px]"
        />
        <div className="relative flex flex-col items-center">
          {label && <Etiqueta className="text-brand-primary">{label}</Etiqueta>}
          <h2 className="max-w-[1200px] font-black text-brand-text-primary">{title}</h2>
          {label && <Rayita className="bg-brand-primary" />}
        </div>
        {text && <p className="relative max-w-[720px] text-[clamp(17px,1.35vw,22px)] leading-relaxed text-brand-text-primary/80">{text}</p>}
        <div className="relative flex flex-wrap justify-center gap-3.5">{children}</div>
      </Reveal>
    </div>
  </section>
);

export default CtaBand;

/** Clases para un botón secundario sobre la franja (que siempre es oscura). */
export const ON_BAND_GHOST = '!border-brand-text-primary/25 !bg-brand-text-primary/10 text-brand-text-primary';
