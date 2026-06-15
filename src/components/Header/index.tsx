import { Container } from '@/components/Container';
import { site } from '@/config/site';
import { Bar, Inner, Brand, Dot, Nav } from './styles';

// Cabeçalho fixo com marca e navegação por âncoras.
export function Header() {
  return (
    <Bar>
      <Container>
        <Inner>
          <Brand href="#top">
            <Dot />
            {site.name}
          </Brand>
          <Nav>
            <a href="#recursos">Recursos</a>
            <a href="#modulos">Módulos</a>
            <a href={site.repoUrl} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </Nav>
        </Inner>
      </Container>
    </Bar>
  );
}
