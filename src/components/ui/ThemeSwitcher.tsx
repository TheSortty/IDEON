import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../contexts/ThemeContext';

// Colores de marca (tailwind.config.cjs) como valores reales: framer-motion
// interpola color/filter/fill en cada frame y necesita el valor, no el
// nombre de una clase de Tailwind.
const GLOW_COLOR = '#D400FF'; // brand-primary
const OFF_COLOR = '#A9A1D1'; // brand-text-secondary

// El foco se enciende (vidrio con relleno + filamento + glow + parpadeo) en
// modo claro y se apaga en modo oscuro. Un click alterna el tema. (Tenía una
// cadenita para tirar; se sacó el 14/12/2026 porque distraía.)
const ThemeSwitcher: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === 'light';

  // El tema real solo se conoce en el navegador (lo fija el script del <head>
  // de index.html). El HTML pre-renderizado no puede saberlo, así que el foco
  // se dibuja recién después de montar: si se hidratara con el tema
  // equivocado, quedaría con el aria-label y el brillo al revés.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="h-12 w-12" aria-hidden="true" />;
  const color = isLight ? GLOW_COLOR : OFF_COLOR;

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={toggleTheme}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleTheme();
        }
      }}
      aria-label={isLight ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
      className="relative flex items-center justify-center h-12 w-12 rounded-full cursor-pointer hover:bg-content/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base transition-colors duration-300"
    >
      <motion.svg
        width="34"
        height="34"
        viewBox="0 0 24 28"
        fill="none"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={{
          stroke: color,
          filter: isLight
            ? [
                'drop-shadow(0 0 0px rgba(212,0,255,0))',
                `drop-shadow(0 0 16px ${GLOW_COLOR})`,
                `drop-shadow(0 0 4px ${GLOW_COLOR}66)`,
                `drop-shadow(0 0 14px ${GLOW_COLOR}cc)`,
              ]
            : 'drop-shadow(0 0 0px rgba(212,0,255,0))',
        }}
        transition={
          isLight
            ? { duration: 0.7, times: [0, 0.35, 0.55, 1] }
            : { duration: 0.3 }
        }
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
      >
        {/* Vidrio */}
        <motion.circle
          cx="12"
          cy="10"
          r="7"
          animate={{ fill: isLight ? `${GLOW_COLOR}33` : 'transparent' }}
          transition={{ duration: 0.5 }}
        />
        {/* Filamento (la "resistencia" de adentro) */}
        <motion.path
          d="M8.8 12.5 10.4 8 12 12.5 13.6 8 15.2 12.5"
          strokeWidth={1.2}
          animate={{ stroke: isLight ? GLOW_COLOR : OFF_COLOR, opacity: isLight ? 1 : 0.55 }}
          transition={{ duration: 0.4 }}
        />
        <path d="M8.8 12.5v3M15.2 12.5v3" strokeWidth={1} />
        {/* Cuello */}
        <path d="M9 16.3 9.7 19h4.6l.7-2.7" />
        {/* Rosca de la base */}
        <path d="M9.9 19.6h4.2" strokeWidth={1.3} />
        <path d="M10.1 21.4h3.8" strokeWidth={1.3} />
        <path d="M10.3 23.2h3.4" strokeWidth={1.3} />
        {/* Casquillo inferior */}
        <path d="M10.8 25h2.4" strokeWidth={2} />
      </motion.svg>
    </div>
  );
};

export default ThemeSwitcher;
