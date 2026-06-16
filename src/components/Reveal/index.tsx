import { useEffect, useRef, useState, type ReactNode } from 'react';
import { RevealRoot } from './styles';

type RevealProps = {
  children: ReactNode;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
};

// Anima a entrada (fade + slide-up) quando o elemento entra na viewport.
// Respeita prefers-reduced-motion: nesse caso aparece direto, sem transição.
export function Reveal({ children, as, className }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (reduced) {
      setVisible(true);
      return;
    }

    // Já visível no primeiro paint? Mostra sem esconder, evita flicker.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85) {
      setVisible(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <RevealRoot ref={ref} as={as} className={className} $visible={visible}>
      {children}
    </RevealRoot>
  );
}
