import React from 'react';
import AppLink from '../../components/ui/AppLink';
import Icon from '../../components/ui/Icon';
import Reveal from '../../components/ui/Reveal';
import SpotlightCard from '../../components/ui/SpotlightCard';
import CtaBand from '../../components/page/CtaBand';
import NumberedSteps from '../../components/page/NumberedSteps';
import PageNav from '../../components/page/PageNav';
import PageShell from '../../components/page/PageShell';
import QuoteButton from '../../components/page/QuoteButton';
import MiniMock from '../../components/illustrations/MiniMock';
import { useServicePageSeo } from '../../components/page/servicePageSeo';
import { SERVICE_LINES, SERVICIOS, SERVICIOS_META, type Plan } from '../../constants/services';
import { COTIZAR } from '../../constants/navigation';
import { isLivePath } from '../../routes';
import { cn } from '../../lib/cn';
import { balancedGrid } from '../../lib/grid';
import { Etiqueta, Rayita } from '../../components/ui/SectionLabel';

const PlanCard: React.FC<{ plan: Plan }> = ({ plan }) => {
  const featured = plan.featured === true;
  return (
    <SpotlightCard
      className={cn(
        'flex flex-col overflow-visible rounded-[18px] p-[clamp(28px,2.6vw,48px)]',
        featured && 'plan-featured border-2 border-transparent bg-surface-raised/70',
      )}
      contentClassName="flex flex-1 flex-col"
    >
      {featured && (
        <span className="absolute -top-[15px] left-9 z-10 rounded-full bg-accent-solid px-4 py-1 text-[13px] font-bold text-accent-ink">
          {SERVICIOS.featuredBadge}
        </span>
      )}
      <div className="flex flex-1 flex-col gap-[22px]">
        <span className="flex h-[52px] w-[52px] items-center justify-center rounded-[14px] border border-accent/35 bg-accent/15 text-accent">
          <Icon name={plan.icon} />
        </span>
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-[clamp(34px,2.6vw,46px)] font-extrabold leading-tight text-content">{plan.name}</h2>
          <span
            className={cn(
              'rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.08em]',
              featured ? 'bg-accent-solid text-accent-ink' : 'bg-content/10 text-content',
            )}
          >
            {plan.tag}
          </span>
        </div>
        <p className="text-[clamp(16px,1.15vw,19px)] leading-relaxed text-content-muted">{plan.description}</p>
        {plan.includesFrom && <p className="text-sm font-bold text-accent-text">{plan.includesFrom}</p>}
        <ul className="check-list m-0 flex flex-grow list-none flex-col gap-3 p-0 text-[clamp(15px,1.05vw,18px)] leading-normal text-content">
          {plan.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <p
          className={cn(
            'border-t pt-[18px] text-sm italic leading-relaxed text-content-muted',
            featured ? 'border-accent/25' : 'border-line',
          )}
        >
          {plan.idealFor}
        </p>
        <QuoteButton plan={plan.name} variant={featured ? 'primary' : 'outline'} className="w-full">
          {SERVICIOS.planCta}
        </QuoteButton>
      </div>
    </SpotlightCard>
  );
};

const ServiciosPage: React.FC = () => {
  useServicePageSeo(SERVICIOS_META);
  const [before, highlight, after] = SERVICIOS.title;

  return (
    <PageShell orb="center">
      <section className="pb-14 pt-[72px]">
        <div className="container-site flex flex-col items-center gap-[22px] text-center">
          <h1 className="max-w-[1200px] animate-rise font-extrabold text-content">
            {before}
            <span className="text-gradient-pan animate-gradient-pan">{highlight}</span>
            {after}
          </h1>
        </div>
      </section>

      <PageNav items={SERVICIOS.pageNav} />

      <section id="planes" className="!pt-6">
        <Reveal className={cn(balancedGrid(SERVICIOS.plans.length, { max: 3, mid: 1 }), 'container-site items-stretch gap-6 pt-4')}>
          {SERVICIOS.plans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </Reveal>
        <Reveal className="container-site mt-8">
          <div className={cn(balancedGrid(SERVICIOS.trust.length), 'gap-4')}>
            {SERVICIOS.trust.map((item) => (
              <SpotlightCard key={item.title} className="rounded-[18px] px-[22px] py-5">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-[38px] w-[38px] flex-shrink-0 items-center justify-center rounded-[11px] border border-accent/35 bg-accent/15 text-accent">
                    <Icon name={item.icon} size={18} />
                  </span>
                  <span className="flex flex-col gap-1">
                    <strong className="text-[clamp(16px,1.2vw,20px)] text-content">{item.title}</strong>
                    <span className="text-[clamp(14px,1vw,17px)] text-content-muted">{item.description}</span>
                  </span>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="servicios">
        <div className="container-site">
          <Reveal className="mb-12">
            <Etiqueta>{SERVICIOS.linesLabel}</Etiqueta>
            <h2 className="title-section text-content">{SERVICIOS.linesTitle}</h2>
            <Rayita />
          </Reveal>
          {/* Tarjetas grandes: título y desglose arriba (se entiende qué
              incluye cada servicio antes de entrar) y la ilustración abajo,
              quieta hasta pasar el mouse. */}
          <Reveal className="grid grid-cols-1 gap-5 min-[1000px]:grid-cols-3">
            {SERVICE_LINES.map((line) => (
              <AppLink
                key={line.slug}
                to={line.path}
                className="group flex h-full flex-col gap-6 rounded-[18px] border border-line bg-surface-raised p-[clamp(24px,2.4vw,36px)] text-content no-underline shadow-[var(--shadow-card)] transition-[transform,border-color] duration-long ease-emphasis hover:-translate-y-1 hover:border-accent/40"
              >
                <span className="flex items-center gap-4">
                  <span className="flex h-[56px] w-[56px] flex-shrink-0 items-center justify-center rounded-[16px] border border-accent/35 bg-accent/15 text-accent">
                    <Icon name={line.icon} size={26} />
                  </span>
                  <span className="text-[clamp(26px,2.2vw,36px)] font-black leading-[1.05] tracking-[-0.02em]">{line.title}</span>
                </span>
                <span className="text-[clamp(17px,1.2vw,19px)] leading-relaxed text-content-muted">{line.description}</span>
                <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                  {line.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[clamp(16px,1.1vw,18px)] leading-snug text-content">
                      <Icon name="check" size={20} className="mt-0.5 flex-shrink-0 text-accent-text" />
                      {item}
                    </li>
                  ))}
                </ul>
                <MiniMock kind={line.slug} className="mt-auto h-[170px]" />
                <span className="link-underline inline-flex items-center gap-1.5 self-start text-[clamp(16px,1.15vw,19px)] font-bold text-accent-text">
                  {SERVICIOS.linesCta}
                </span>
              </AppLink>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="cotizacion">
        <div className="container-site grid grid-cols-1 items-center gap-x-16 gap-y-10 min-[1000px]:grid-cols-2">
          <Reveal className="flex flex-col gap-[18px]">
            <div>
              <Etiqueta>{SERVICIOS.quoteLabel}</Etiqueta>
              <h2 className="font-extrabold text-content">{SERVICIOS.quoteTitle}</h2>
              <Rayita />
            </div>
            <QuoteButton className="self-start">{SERVICIOS.quoteCta}</QuoteButton>
          </Reveal>
          <NumberedSteps steps={SERVICIOS.quoteSteps} />
        </div>
      </section>

      <CtaBand label={SERVICIOS.ctaLabel} title={SERVICIOS.ctaTitle} text={SERVICIOS.ctaText} className="pb-[120px] pt-6">
        <QuoteButton variant="light" size="lg">
          {isLivePath(COTIZAR.path) ? SERVICIOS.ctaButton : SERVICIOS.ctaButtonFallback}
        </QuoteButton>
      </CtaBand>
    </PageShell>
  );
};

export default ServiciosPage;
