import React from 'react';
import AppLink from './AppLink';
import { cn } from '../../lib/cn';

// `secondary` y `gradient` son los nombres viejos: siguen funcionando para las
// secciones que todavía no se migraron al rediseño (se mapean a ghost/primary).
type Variant = 'primary' | 'outline' | 'ghost' | 'light' | 'secondary' | 'gradient';
type Size = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children?: React.ReactNode;
}

// Tres formas de renderizar con los mismos estilos:
//  - `to`:   destino de navegación → <Link> de React Router si es del sitio
//            (navega sin recargar), <a> en pestaña nueva si es externo.
//  - `href`: link externo, mailto:, wa.me o ancla → <a>.
//  - nada:   acción → <button>.
type ButtonAsButton = BaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className'> & { href?: undefined; to?: undefined };

type ButtonAsAnchor = BaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'className'> & { href: string; to?: undefined };

type ButtonAsLink = BaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'href'> & { to: string; href?: undefined; state?: unknown };

type ButtonProps = ButtonAsButton | ButtonAsAnchor | ButtonAsLink;

const base =
  'group relative isolate inline-flex items-center justify-center gap-2.5 overflow-hidden whitespace-nowrap rounded-full font-bold no-underline ' +
  'transition-[transform,box-shadow,border-color,background-color,color] duration-fast ease-out ' +
  'hover:-translate-y-px active:translate-y-0 ' +
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base ' +
  'disabled:pointer-events-none disabled:opacity-50';

const sizes: Record<Size, string> = {
  sm: 'min-h-[46px] px-[22px] text-[15px]',
  md: 'min-h-[54px] px-7 text-base',
  lg: 'min-h-[60px] px-8 text-[17px]',
};

const variants: Record<Variant, string> = {
  // Botón fucsia sólido y redondeado del manual de marca: sin degradado ni
  // brillo animado. Movimiento corto (guía "web profesional" de Celeste).
  primary: 'bg-accent-solid text-accent-ink hover:bg-accent-solid-hover',
  outline:
    'border-[1.5px] border-content/30 bg-transparent text-content ' +
    'hover:border-accent-text hover:text-accent-text',
  ghost:
    'glass text-content hover:border-accent/60 hover:bg-accent/10',
  // Para usar sobre superficies de color (la tarjeta promo, el CTA final).
  light: 'bg-accent-ink text-brand-surface hover:bg-accent-ink/90',
  secondary: '',
  gradient: '',
};
variants.secondary = variants.ghost;
variants.gradient = variants.primary;

/**
 * Las clases de un botón, para cuando el "botón" es parte de algo clickeable
 * más grande (una tarjeta-link entera) y no puede ser un <a> o <button> propio.
 */
export const buttonClasses = (variant: Variant = 'primary', size: Size = 'md', className?: string): string =>
  cn(base, sizes[size], variants[variant], className);

const Button: React.FC<ButtonProps> = ({ children, className, variant = 'primary', size = 'md', ...props }) => {
  const classes = buttonClasses(variant as Variant, size as Size, className);

  if (typeof props.to === 'string') {
    const { to, ...linkProps } = props as ButtonAsLink;
    return (
      <AppLink to={to} className={classes} {...linkProps}>
        {children}
      </AppLink>
    );
  }

  if (typeof props.href === 'string') {
    const { href, ...anchorProps } = props as ButtonAsAnchor;
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...(props as ButtonAsButton)}>
      {children}
    </button>
  );
};

export default Button;
