import React from 'react';
import { cn } from '../../lib/cn';

/** Etiqueta del manual de marca: va arriba del título de una sección. */
export const Etiqueta: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <p className={cn('etiqueta', className)}>{children}</p>
);

/** Rayita del manual de marca: va debajo del título de una sección. */
export const Rayita: React.FC<{ className?: string }> = ({ className }) => (
  <span aria-hidden="true" className={cn('rayita', className)} />
);
