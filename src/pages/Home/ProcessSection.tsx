import React from 'react';
import AppLink from '../../components/ui/AppLink';
import Reveal from '../../components/ui/Reveal';
import { PROCESS } from '../../constants/home';
import { NAV_ITEMS } from '../../constants/navigation';
import { resolveNav } from '../../routes';
import { Etiqueta, Rayita } from '../../components/ui/SectionLabel';

/**
 * Proceso en 4 pasos: tarjetas apiladas (sticky) que se superponen al bajar,
 * cada una con un pequeño desplazamiento (--i × 18 px). En celular dejan de
 * ser sticky y quedan apiladas normales (.stack-card en index.css).
 */
const ProcessSection: React.FC = () => {
  const preguntas = NAV_ITEMS.find((item) => item.id === 'preguntas');
  const faqHref = preguntas ? resolveNav(preguntas) : null;

  return (
    <section className="band">
      <div className="container-site">
        {/* Título a todo el ancho (1 o 2 líneas), con el link debajo. */}
        <Reveal className="mb-[clamp(40px,5vw,80px)] flex flex-col gap-5">
          <div>
            <Etiqueta>{PROCESS.label}</Etiqueta>
            <h2 className="title-section text-content">
              {PROCESS.titleStart} <span className="text-gradient">{PROCESS.titleHighlight}</span>
            </h2>
            <Rayita />
          </div>
          {faqHref && (
            <div>
              <AppLink
                to={faqHref}
                className="link-underline group inline-flex min-h-11 items-center gap-1.5 text-lg font-bold text-accent-text no-underline hover:text-content"
              >
                {PROCESS.faqLink}
              </AppLink>
            </div>
          )}
        </Reveal>

        <ol className="m-0 flex list-none flex-col gap-4 p-0 md:gap-6">
          {PROCESS.steps.map((step, i) => (
            <li key={step.title} className="stack-card" style={{ '--i': i } as React.CSSProperties}>
              <Reveal
                index={i}
                className="grid items-center gap-x-[clamp(24px,4vw,72px)] gap-y-4 rounded-[18px] border border-line bg-surface-raised p-[clamp(24px,3.4vw,56px)] shadow-[var(--shadow-card)] md:min-h-[240px] md:grid-cols-[clamp(80px,8vw,150px)_minmax(0,1fr)_minmax(0,1.1fr)]"
              >
                <span className="text-gradient block text-[clamp(56px,6vw,112px)] font-black leading-[0.85] tracking-[-0.04em]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-[clamp(26px,3vw,52px)] font-black leading-[1] tracking-[-0.03em] text-content">
                  {step.title}
                </h3>
                <p className="measure text-[clamp(17px,1.4vw,25px)] leading-snug text-content-muted">{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ProcessSection;
