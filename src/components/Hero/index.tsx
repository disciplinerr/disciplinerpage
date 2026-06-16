import { Container } from '@/components/Container';
import { Button } from '@/components/Button';
import { T } from '@/components/T';
import { site } from '@/config/site';
import {
  Section,
  Stack,
  Eyebrow,
  Title,
  Lead,
  Actions,
  Stats,
} from './styles';

// Hero (variante manifesto do design): declaração forte + CTAs + métricas.
export function Hero() {
  return (
    <Section id="topo">
      <Container>
        <Stack>
          <Eyebrow>
            <T
              pt="// não é um app de produtividade. é um campo de treino."
              en="// not a productivity app. a training ground."
            />
          </Eyebrow>

          <Title>
            <T
              pt={
                <>
                  Disciplina não se baixa.
                  <br />
                  Se treina.
                </>
              }
              en={
                <>
                  Discipline isn&apos;t downloaded.
                  <br />
                  It&apos;s trained.
                </>
              }
            />
          </Title>

          <Lead>
            <T
              pt="Um desafio de matemática e código por dia. Uma rotina que registra tudo — inclusive o que você pulou. Uma trilha de Backend + DevOps sem pular fases. A IA avalia, mas nunca resolve por você."
              en="One math and code challenge per day. A routine that logs everything — including what you skipped. A Backend + DevOps trail with no skipping phases. AI evaluates, but never solves for you."
            />
          </Lead>

          <Actions>
            <Button href={site.repoUrl} target="_blank" rel="noopener noreferrer">
              <T pt="Ver no GitHub" en="View on GitHub" />
              <span aria-hidden="true">→</span>
            </Button>
            <Button variant="ghost" href="#desafio">
              <T pt="Como funciona" en="How it works" />
            </Button>
          </Actions>

          <Stats>
            <span>
              <T pt="1 desafio/dia" en="1 challenge/day" />
            </span>
            <span>PASSOU · FALHOU · PARCIAL</span>
            <span>
              <T pt="6 fases · sem atalhos" en="6 phases · no shortcuts" />
            </span>
            <span>open-source</span>
          </Stats>
        </Stack>
      </Container>
    </Section>
  );
}
