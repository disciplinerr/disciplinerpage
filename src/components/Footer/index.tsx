import { Container } from '@/components/Container';
import { site } from '@/config/site';
import { Foot, Inner, Links } from './styles';

// Rodapé com créditos e links institucionais.
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <Foot>
      <Container>
        <Inner>
          <span>
            © {year} {site.name}. Feito com disciplina.
          </span>
          <Links>
            <a href={site.repoUrl} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={site.releasesUrl} target="_blank" rel="noreferrer">
              Releases
            </a>
          </Links>
        </Inner>
      </Container>
    </Foot>
  );
}
