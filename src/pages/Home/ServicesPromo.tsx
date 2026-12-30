import React from 'react';
import AppLink from '../../components/ui/AppLink';
import Reveal from '../../components/ui/Reveal';
import { SERVICES_PROMO } from '../../constants/home';
import { whatsappUrl } from '../../constants/contact';
import { resolveNav } from '../../routes';
import { Etiqueta, Rayita } from '../../components/ui/SectionLabel';

// Tarjeta-link a Servicios: el texto a la izquierda y, a la derecha, el
// botón como un bloque GIGANTE que ocupa todo el alto del recuadro, para que
// no quede duda de a dónde lleva (decisión 14/12/2026). Toda la tarjeta es el
// link. Mientras /servicios/ no esté publicada, lleva a WhatsApp.
const ServicesPromo: React.FC = () => {
  const to = resolveNav({ path: '/servicios/', fallback: whatsappUrl(SERVICES_PROMO.whatsappMessage) }) ?? '/';

  return (
    <section id="servicios">
      <div className="container-site">
        <Reveal>
          <AppLink
            to={to}
            className="group relative isolate grid gap-[clamp(20px,2.4vw,32px)] overflow-hidden rounded-[18px] bg-gradient-to-br from-accent-solid to-[rgb(var(--blue-600))] p-[clamp(20px,2.4vw,32px)] text-accent-ink no-underline shadow-[var(--shadow-card)] min-[900px]:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(500px_260px_at_20%_0%,rgb(255_255_255/0.18),transparent_70%)]"
            />
            <div className="flex flex-col justify-center p-[clamp(8px,2vw,32px)]">
              <Etiqueta className="text-accent-ink/85">{SERVICES_PROMO.label}</Etiqueta>
              <h2 className="title-section text-accent-ink">{SERVICES_PROMO.title}</h2>
              <Rayita className="bg-accent-ink" />
              <p className="mt-4 text-[clamp(17px,1.4vw,22px)] text-accent-ink/85">{SERVICES_PROMO.subtitle}</p>
            </div>
            <span className="flex min-h-[160px] items-center justify-between gap-6 rounded-[12px] bg-white px-[clamp(24px,3vw,48px)] py-8 text-[clamp(28px,3.2vw,54px)] font-black leading-[1.02] tracking-[-0.03em] text-[rgb(var(--blue-600))] transition-[transform,box-shadow] duration-long ease-emphasis group-hover:-translate-y-1 group-hover:shadow-[0_24px_50px_-20px_rgb(0_0_0/0.45)]">
              <span className="max-w-[12ch]">{SERVICES_PROMO.cta}</span>
            </span>
          </AppLink>
        </Reveal>
      </div>
    </section>
  );
};

export default ServicesPromo;
