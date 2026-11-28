import React from 'react';
import Reveal from '../ui/Reveal';
import SpotlightCard from '../ui/SpotlightCard';
import type { Step } from '../../constants/services';

/** Lista vertical de pasos numerados ("Cómo cotizamos", "Cómo lo hacemos"). */
const NumberedSteps: React.FC<{ steps: readonly Step[] }> = ({ steps }) => (
  <Reveal>
    <ol className="m-0 flex list-none flex-col gap-3 p-0">
      {steps.map((step, i) => (
        <SpotlightCard as="li" key={step.title} className="rounded-[22px] p-[clamp(22px,2vw,36px)]">
          <div className="flex items-center gap-[clamp(18px,2vw,32px)]">
            <span className="text-gradient w-[1.3em] flex-shrink-0 text-[clamp(36px,3.4vw,60px)] font-black leading-none tracking-[-0.04em]">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span>
              <strong className="mb-1.5 block text-[clamp(19px,1.5vw,28px)] font-extrabold leading-tight text-content">{step.title}</strong>
              <span className="text-[clamp(16px,1.1vw,19px)] leading-relaxed text-content-muted">{step.description}</span>
            </span>
          </div>
        </SpotlightCard>
      ))}
    </ol>
  </Reveal>
);

export default NumberedSteps;
