import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type Lang = 'pt' | 'en';

type LanguageContextValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
};

const STORAGE_KEY = 'discipliner-lang';

const LanguageContext = createContext<LanguageContextValue | null>(null);

// Provider de idioma. Server renderiza sempre 'pt' (default); no client, lê a
// preferência salva no localStorage — espelha o comportamento do design original.
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('pt');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'pt') setLangState(saved);
    } catch {
      // localStorage indisponível (modo privado etc.) — segue com 'pt'.
    }
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      // ignora falha de persistência.
    }
  }, []);

  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang precisa estar dentro de <LanguageProvider>');
  return ctx;
}
