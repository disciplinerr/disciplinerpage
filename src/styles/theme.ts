// Design tokens extraídos do design Discipliner (monocromático, alto contraste).
// Tudo referencia estes valores — nada de cor hardcoded nos componentes.
export const theme = {
  colors: {
    bg: '#0a0a0a',
    surface: '#101010',
    surfaceAlt: '#0d0d0d',
    text: '#fafafa',
    textMuted: '#9a9a9a',
    textFaint: '#6f6f6f',
    border: '#1d1d1d',
    borderMid: '#232323',
    borderStrong: '#2e2e2e',
    borderHover: '#3d3d3d',
    hoverBtn: '#d9d9d9',
  },
  font: {
    display: "'Archivo', Helvetica, Arial, sans-serif",
    mono: "'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
  },
  layout: {
    maxWidth: '1120px',
    gutter: '24px',
    headerHeight: '64px',
  },
  radius: {
    sm: '6px',
    md: '9px',
    lg: '14px',
    xl: '16px',
  },
  breakpoints: {
    sm: '640px',
    md: '860px',
    lg: '1024px',
  },
} as const;

export type AppTheme = typeof theme;
