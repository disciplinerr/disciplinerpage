import { Container } from '@/components/Container';
import { Reveal } from '@/components/Reveal';
import { T } from '@/components/T';
import {
  Section,
  Inner,
  Head,
  Eyebrow,
  Title,
  Grid,
  Card,
  Step,
  CardTitle,
  CardText,
  Verdicts,
  Tag,
  Note,
  NoteTag,
} from './styles';

// "Como funciona": três passos do desafio diário + a regra dura da rotina/trilha.
export function HowItWorks() {
  return (
    <Section id="desafio">
      <Container>
        <Inner>
          <Reveal>
            <Head>
              <Eyebrow>
                <T pt="// como funciona" en="// how it works" />
              </Eyebrow>
              <Title>
                <T
                  pt="Um desafio por dia. O mesmo o dia inteiro."
                  en="One challenge a day. The same one all day."
                />
              </Title>
            </Head>
          </Reveal>

          <Grid>
            <Reveal>
              <Card>
                <Step>01</Step>
                <CardTitle>
                  <T
                    pt="O dia começa com um desafio"
                    en="The day starts with a challenge"
                  />
                </CardTitle>
                <CardText>
                  <T
                    pt="Um problema de matemática ou física + uma tarefa de programação, gerados para o seu nível na trilha. Sem botão de regenerar: o desafio de hoje é o desafio de hoje."
                    en="One math or physics problem + one programming task, generated for your level on the trail. No regenerate button: today's challenge is today's challenge."
                  />
                </CardText>
              </Card>
            </Reveal>

            <Reveal>
              <Card>
                <Step>02</Step>
                <CardTitle>
                  <T pt="Você resolve de verdade" en="You actually solve it" />
                </CardTitle>
                <CardText>
                  <T
                    pt="Derivação matemática obrigatória e código em textarea pura — sem highlight, sem autocomplete, sem IA. O código roda em sandbox no próprio navegador."
                    en="Mandatory math derivation and code in a plain textarea — no highlighting, no autocomplete, no AI. Code runs in a sandbox right in the browser."
                  />
                </CardText>
              </Card>
            </Reveal>

            <Reveal>
              <Card>
                <Step>03</Step>
                <CardTitle>
                  <T pt="A avaliação é seca" en="The evaluation is dry" />
                </CardTitle>
                <CardText>
                  <T
                    pt="A IA nunca explica a solução. O veredito é um carimbo e uma frase — nada mais. Aprender a resposta continua sendo trabalho seu."
                    en="AI never explains the solution. The verdict is a stamp and one sentence — nothing more. Learning the answer is still your job."
                  />
                </CardText>
                <Verdicts>
                  <Tag $strong>
                    <T pt="PASSOU" en="PASS" />
                  </Tag>
                  <Tag>PARCIAL</Tag>
                  <Tag>
                    <T pt="FALHOU" en="FAIL" />
                  </Tag>
                </Verdicts>
              </Card>
            </Reveal>
          </Grid>

          <Reveal>
            <Note>
              <p>
                <T
                  pt={
                    <>
                      <strong>A rotina não perdoa:</strong> itens pulados não
                      somem — ficam registrados para sempre. E a trilha de
                      Backend + DevOps só anda em ordem: a API rejeita
                      conclusões fora de sequência.
                    </>
                  }
                  en={
                    <>
                      <strong>The routine doesn&apos;t forgive:</strong> skipped
                      items don&apos;t disappear — they&apos;re logged forever.
                      And the Backend + DevOps trail only moves in order: the API
                      rejects out-of-order completions.
                    </>
                  }
                />
              </p>
              <NoteTag>
                <T pt="PULADO ≠ apagado" en="SKIPPED ≠ erased" />
              </NoteTag>
            </Note>
          </Reveal>
        </Inner>
      </Container>
    </Section>
  );
}
