import { Container } from '@/components/Container';
import { Button } from '@/components/Button';
import { site } from '@/config/site';
import { Section, Content, Badge, Title, Subtitle, Actions } from './styles';

// Dobra principal: promessa do produto + CTAs para o repositório e releases.
export function Hero() {
  return (
    <Section id="top">
      <Container>
        <Content>
          <Badge href={site.releasesUrl} target="_blank" rel="noreferrer">
            🚀 Última versão <strong>{site.latestRelease}</strong> disponível
          </Badge>
          <Title>
            Discipline-se. <span>Todo dia.</span>
          </Title>
          <Subtitle>
            {site.name} reúne desafios diários, rotina, controle financeiro e
            inglês técnico num só lugar — para transformar intenção em hábito e
            manter a consistência que importa.
          </Subtitle>
          <Actions>
            <Button href={site.repoUrl} target="_blank" rel="noreferrer">
              Ver no GitHub
            </Button>
            <Button
              variant="ghost"
              href="#modulos"
            >
              Conhecer os módulos
            </Button>
          </Actions>
        </Content>
      </Container>
    </Section>
  );
}
