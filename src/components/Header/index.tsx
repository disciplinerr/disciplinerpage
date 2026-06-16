import { Container } from '@/components/Container';
import { Button } from '@/components/Button';
import { GitHubIcon } from '@/components/GitHubIcon';
import { T } from '@/components/T';
import { useLang } from '@/i18n/LanguageContext';
import { site, asset } from '@/config/site';
import {
  Bar,
  Inner,
  Brand,
  Nav,
  Right,
  LangSwitch,
  LangButton,
} from './styles';

// Cabeçalho fixo: marca, navegação por âncoras, troca de idioma e CTA do GitHub.
export function Header() {
  const { lang, setLang } = useLang();

  return (
    <Bar>
      <Container>
        <Inner>
          <Brand href="#topo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset('/logo.svg')}
              alt="Discipliner"
              width={30}
              height={30}
            />
            <span>Discipliner</span>
          </Brand>

          <Nav>
            <a href="#desafio">
              <T pt="Desafio" en="Challenge" />
            </a>
            <a href="#metodo">
              <T pt="Método" en="Method" />
            </a>
            <a href="#stack">Stack</a>
          </Nav>

          <Right>
            <LangSwitch>
              <LangButton
                type="button"
                $active={lang === 'pt'}
                onClick={() => setLang('pt')}
              >
                PT
              </LangButton>
              <LangButton
                type="button"
                $active={lang === 'en'}
                onClick={() => setLang('en')}
              >
                EN
              </LangButton>
            </LangSwitch>
            <Button
              href={site.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              size="sm"
            >
              <GitHubIcon size={15} />
              GitHub
            </Button>
          </Right>
        </Inner>
      </Container>
    </Bar>
  );
}
