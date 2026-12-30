/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                // ---- Capa 1: la paleta de marca. Se mantiene tal cual para no
                // romper nada, pero los componentes nuevos deben usar los roles
                // de abajo, no estos nombres.
                'brand-background': '#0C022D',
                'brand-surface': '#21115C',
                'brand-primary': '#D400FF',
                'brand-primary-hover': '#a100c2',
                'brand-text-primary': '#F8F8F8',
                'brand-text-secondary': '#A9A1D1',

                // ---- Capa 2: los roles. Apuntan a las custom properties de
                // src/index.css, así que cambian solos con el tema y no hace
                // falta duplicar cada clase con su variante `dark:`.
                'surface-base': 'rgb(var(--bg) / <alpha-value>)',
                'surface-raised': 'rgb(var(--surface) / <alpha-value>)',
                'content': 'rgb(var(--text) / <alpha-value>)',
                'content-muted': 'rgb(var(--text-muted) / <alpha-value>)',
                'accent': 'rgb(var(--accent) / <alpha-value>)',
                'accent-hover': 'rgb(var(--accent-hover) / <alpha-value>)',
                // Para superficies rellenas que llevan texto encima. Ver la
                // nota sobre contraste en src/index.css.
                'accent-solid': 'rgb(var(--accent-solid) / <alpha-value>)',
                'accent-solid-hover': 'rgb(var(--accent-solid-hover) / <alpha-value>)',
                'accent-ink': 'rgb(var(--accent-ink) / <alpha-value>)',
                // Etapa B del rediseño.
                'accent-2': 'rgb(var(--accent-2) / <alpha-value>)',      // azul del sistema de diseño
                'accent-text': 'rgb(var(--accent-text) / <alpha-value>)', // acento para TEXTO (pasa AA en los dos temas)
                'whatsapp': 'rgb(var(--whatsapp) / <alpha-value>)',
            },
            borderColor: {
                'line': 'var(--border)',
                'line-strong': 'var(--border-strong)',
            },
            transitionTimingFunction: {
                'out-token': 'var(--ease-out)',
                'emphasis': 'var(--ease-emphasis)',
            },
            transitionDuration: {
                'fast': 'var(--dur-fast)',
                'medium': 'var(--dur-medium)',
                'long': 'var(--dur-long)',
                'theme': 'var(--dur-theme)',
            },
            fontFamily: {
                sans: ['Poppins', 'Segoe UI', 'Arial', 'sans-serif'],
                title: ['Archivo', 'Arial Black', 'sans-serif'],
            },
            // Los roles tipográficos, apuntando a las custom properties de
            // src/index.css. Los h1/h2/h3 ya los toman por la regla base; esto
            // es para cuando hace falta el mismo tamaño en algo que no es un
            // heading real.
            fontSize: {
                'h1': ['var(--h1-size)', { lineHeight: 'var(--h1-line)', letterSpacing: 'var(--h1-track)' }],
                'h2': ['var(--h2-size)', { lineHeight: 'var(--h2-line)', letterSpacing: 'var(--h2-track)' }],
                'h3': ['var(--h3-size)', { letterSpacing: 'var(--h3-track)' }],
                'body': ['var(--body-size)'],
            },
            spacing: {
                'section': 'var(--space-section)',
            },
            animation: {
                'neon-glow': 'neon-glow 2.5s ease-in-out infinite alternate',
                'float': 'float 6s ease-in-out infinite',
                'float-delayed': 'float 6s ease-in-out 3s infinite',
                // Paneo continuo del degradado del CTA. Va y vuelve sobre el
                // mismo recorrido (0% -> 100% -> 0%) para que el loop no tenga
                // salto: un paneo en una sola direccion cortaria al reiniciar.
                'gradient-pan': 'gradient-pan 6s ease-in-out infinite',
                // Loops decorativos del rediseño. Van en CSS (no framer-motion)
                // porque corren en el compositor sin JS: en celulares de gama
                // media no compiten con el hilo principal. La regla global de
                // prefers-reduced-motion de index.css los frena.
                'orb': 'orb 18s ease-in-out infinite',
                'orb-reverse': 'orb 24s ease-in-out infinite reverse',
                'ping-soft': 'ping-soft 2.6s cubic-bezier(0.16, 1, 0.3, 1) infinite',
                'dot-pulse': 'dot-pulse 1.8s ease-in-out infinite',
                'halo-breathe': 'halo-breathe 3s ease-in-out infinite',
                // Entrada del primer pantallazo (hero). Es CSS y no framer-motion
                // a propósito: arranca con el HTML pre-renderizado, sin esperar
                // al JS, así el título no queda invisible y el LCP no se demora.
                'rise': 'rise 1.2s cubic-bezier(0.16, 1, 0.3, 1) both',
            },
            keyframes: {
                'neon-glow': {
                    'from': { 'box-shadow': '0 0 5px #D400FF, 0 0 10px #D400FF, 0 0 15px #D400FF' },
                    'to': { 'box-shadow': '0 0 10px #D400FF, 0 0 20px #D400FF, 0 0 30px #D400FF' },
                },
                'float': {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                'gradient-pan': {
                    '0%, 100%': { 'background-position': '0% 50%' },
                    '50%': { 'background-position': '100% 50%' },
                },
                'orb': {
                    '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
                    '50%': { transform: 'translate(50px, -40px) scale(1.1)' },
                },
                'ping-soft': {
                    '0%': { transform: 'scale(1)', opacity: '0.8' },
                    '80%, 100%': { transform: 'scale(1.6)', opacity: '0' },
                },
                'dot-pulse': {
                    '0%, 100%': { opacity: '0.25', transform: 'scale(1)' },
                    '50%': { opacity: '1', transform: 'scale(1.4)' },
                },
                'halo-breathe': {
                    '0%, 100%': { transform: 'scale(1)' },
                    '50%': { transform: 'scale(1.12)' },
                },
                'rise': {
                    'from': { opacity: '0', transform: 'translateY(28px)', filter: 'blur(8px)' },
                    'to': { opacity: '1', transform: 'translateY(0)', filter: 'blur(0)' },
                },

            }
        },
    },
    plugins: [],
}
