import React from 'react';
import FaqItem from './FaqItem';
import Reveal from '../ui/Reveal';
import type { Faq } from '../../constants/services';

interface FaqListProps {
  id: string;
  title: string;
  faqs: readonly Faq[];
}

// Preguntas con <details>: se abren sin JS y el texto está en el HTML (lo
// lee Google). Las mismas preguntas van al JSON-LD de la página (FAQPage).
const FaqList: React.FC<FaqListProps> = ({ id, title, faqs }) => (
  // Título a la izquierda (queda fijo al bajar) y preguntas a la derecha:
  // aprovecha el ancho sin estirar cada respuesta a 1600px.
  <section id={id} className="pb-[120px]">
    <div className="container-site grid items-start gap-x-16 gap-y-8 min-[1000px]:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
      <Reveal className="pinned-intro">
        <h2 className="font-extrabold text-content">{title}</h2>
      </Reveal>
      <Reveal className="flex flex-col gap-3">
        {faqs.map((faq) => (
          <FaqItem key={faq.question} faq={faq} />
        ))}
      </Reveal>
    </div>
  </section>
);

export default FaqList;
