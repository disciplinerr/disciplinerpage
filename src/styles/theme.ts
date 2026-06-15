// Tokens de design centralizados. Tudo que muda de cor/espaçamento/raio vive aqui,
// então o styled-components de cada componente referencia o tema em vez de hardcode.
export const theme = {
  colors: {
    bg: '#0b0f17',
    bgElevated: '#121826',
    surface: '#161e2e',
    border: '#26304a',
    primary: '#6366f1',
    primaryHover: '#7c80ff',
    accent: '#22d3ee',
    text: '#e6ebf5',
    textMuted: '#9aa6bf',
    success: '#34d399',
    danger: '#f87171',
  },
  radius: {
    sm: '8px',
    md: '14px',
    lg: '22px',
    pill: '999px',
  },
  spacing: (n: number) => `${n * 4}px`,
  font: {
    family:
      "'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    weightRegular: 400,
    weightMedium: 500,
    weightBold: 700,
  },
  layout: {
    maxWidth: '1120px',
  },
  shadow: {
    soft: '0 10px 30px rgba(0, 0, 0, 0.35)',
    glow: '0 0 40px rgba(99, 102, 241, 0.35)',
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
  },
} as const;

export type AppTheme = typeof theme;
