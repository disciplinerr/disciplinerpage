import { Container } from '@/components/Container';
import { Reveal } from '@/components/Reveal';
import { T } from '@/components/T';
import {
  Section,
  Inner,
  Head,
  Eyebrow,
  Title,
  Lead,
  Grid,
  Card,
  Badge,
  CardTitle,
  CardText,
} from './styles';

// "Método": as técnicas de estudo de alta utilidade em que o app se apoia.
export function Method() {
  return (
    <Section id="metodo">
      <Container>
        <Inner>
          <Reveal>
            <Head>
              <Eyebrow>
                <T pt="// método de aprendizado" en="// learning method" />
              </Eyebrow>
              <Title>
                <T
                  pt="Só o que a ciência classifica como alta utilidade."
                  en="Only what the science rates as high utility."
                />
              </Title>
              <Lead>
                <T
                  pt="Das dez técnicas de estudo avaliadas por Dunlosky et al. (2013), apenas duas receberam nota máxima. O Discipliner é construído em cima delas — e de duas aliadas comprovadas."
                  en="Of the ten study techniques reviewed by Dunlosky et al. (2013), only two earned the top rating. Discipliner is built on them — plus two proven allies."
                />
              </Lead>
            </Head>
          </Reveal>

          <Grid>
            <Reveal>
              <Card>
                <Badge $strong>HIGH UTILITY</Badge>
                <CardTitle>
                  <T pt="Repetição espaçada" en="Spaced repetition" />
                </CardTitle>
                <CardText>
                  <T
                    pt="Cada tópico da trilha vira uma carta de revisão, agendada por um algoritmo SM-2-lite. Você revê na hora certa — não quando dá vontade."
                    en="Every trail topic becomes a review card, scheduled by an SM-2-lite algorithm. You review at the right time — not when you feel like it."
                  />
                </CardText>
              </Card>
            </Reveal>

            <Reveal>
              <Card>
                <Badge $strong>HIGH UTILITY</Badge>
                <CardTitle>
                  <T pt="Recall ativo" en="Active recall" />
                </CardTitle>
                <CardText>
                  <T
                    pt="Nada de reler anotações. Você responde de memória, sem cola — e o desafio diário é, ele mesmo, um teste de recuperação."
                    en="No re-reading notes. You answer from memory, no peeking — and the daily challenge is itself a retrieval test."
                  />
                </CardText>
              </Card>
            </Reveal>

            <Reveal>
              <Card>
                <Badge>
                  <T pt="CONCLUSÃO DE FASE" en="PHASE GATE" />
                </Badge>
                <CardTitle>
                  <T pt="Explicações Feynman" en="Feynman explanations" />
                </CardTitle>
                <CardText>
                  <T
                    pt="Para fechar uma fase da trilha, você explica o tema com as próprias palavras, como se ensinasse. Se não consegue explicar, não entendeu."
                    en="To close a trail phase, you explain the topic in your own words, as if teaching it. If you can't explain it, you don't understand it."
                  />
                </CardText>
              </Card>
            </Reveal>

            <Reveal>
              <Card>
                <Badge>
                  <T pt="FOCO" en="FOCUS" />
                </Badge>
                <CardTitle>Pomodoro</CardTitle>
                <CardText>
                  <T
                    pt="Timer embutido para blocos de estudo focado. Simples, presente, sem gamificação — só você e o relógio."
                    en="A built-in timer for focused study blocks. Simple, present, no gamification — just you and the clock."
                  />
                </CardText>
              </Card>
            </Reveal>
          </Grid>
        </Inner>
      </Container>
    </Section>
  );
}
