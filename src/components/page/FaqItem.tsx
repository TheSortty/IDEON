import React from 'react';
import Icon from '../ui/Icon';
import type { Faq } from '../../constants/services';

/** Una pregunta con <details>: se abre sin JS y el texto está en el HTML. */
const FaqItem: React.FC<{ faq: Faq; open?: boolean; hidden?: boolean }> = ({ faq, open, hidden }) => (
  <details
    open={open}
    hidden={hidden}
    className="faq-item group glass rounded-2xl transition-transform duration-long ease-emphasis hover:-translate-y-0.5 hover:border-line-strong open:border-accent/50 open:bg-accent/[0.08]"
  >
    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-[clamp(20px,1.8vw,32px)] py-[clamp(18px,1.5vw,28px)] text-[clamp(17px,1.35vw,23px)] font-bold leading-snug text-content">
      {faq.question}
      <Icon name="chevronDown" size={20} className="faq-chev flex-shrink-0 transition-transform duration-long ease-emphasis" />
    </summary>
    <p className="px-[clamp(20px,1.8vw,32px)] pb-[clamp(20px,1.6vw,28px)] text-[clamp(16px,1.15vw,19px)] leading-relaxed text-content-muted">{faq.answer}</p>
  </details>
);

export default FaqItem;
