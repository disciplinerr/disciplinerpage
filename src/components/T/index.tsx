import type { ReactNode } from 'react';
import { useLang } from '@/i18n/LanguageContext';

type TProps = {
  pt: ReactNode;
  en: ReactNode;
};

// Texto bilíngue: renderiza o conteúdo do idioma ativo. Substitui o truque de
// data-pt/data-en + CSS do design por escolha condicional em React.
export function T({ pt, en }: TProps) {
  const { lang } = useLang();
  return <>{lang === 'en' ? en : pt}</>;
}
