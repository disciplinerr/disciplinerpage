import { Container } from '@/components/Container';
import { Button } from '@/components/Button';
import { site } from '@/config/site';
import { Section, Box, Actions } from './styles';

// Chamada final para ação antes do rodapé.
export function CTA() {
  return (
    <Section>
      <Container>
        <Box>
          <h2>Comece a sua sequência hoje</h2>
          <p>
            Open source e em evolução constante. Explore o código, rode local e
            acompanhe os releases.
          </p>
          <Actions>
            <Button href={site.repoUrl} target="_blank" rel="noreferrer">
              Abrir repositório
            </Button>
            <Button
              variant="ghost"
              href={site.releasesUrl}
              target="_blank"
              rel="noreferrer"
            >
              Ver releases
            </Button>
          </Actions>
        </Box>
      </Container>
    </Section>
  );
}
