import { Container } from '@/components/Container';
import { Reveal } from '@/components/Reveal';
import { T } from '@/components/T';
import {
  Section,
  Inner,
  Head,
  Eyebrow,
  Title,
  Window,
  TitleBar,
  Dot,
  Url,
  Canvas,
  Placeholder,
} from './styles';

// Preview do app: janela de browser falsa com placeholder de screenshot.
export function Preview() {
  return (
    <Section id="preview">
      <Container>
        <Inner>
          <Reveal>
            <Head>
              <Eyebrow>
                <T pt="// o app" en="// the app" />
              </Eyebrow>
              <Title>
                <T
                  pt="Interface sóbria. Sem confete."
                  en="A sober interface. No confetti."
                />
              </Title>
            </Head>
          </Reveal>

          <Reveal>
            <Window>
              <TitleBar>
                <Dot />
                <Dot />
                <Dot />
                <Url>localhost:3000 — discipliner</Url>
              </TitleBar>
              <Canvas>
                <Placeholder>
                  <T
                    pt="[ screenshot: tela do desafio diário ]"
                    en="[ screenshot: daily challenge screen ]"
                  />
                </Placeholder>
              </Canvas>
            </Window>
          </Reveal>
        </Inner>
      </Container>
    </Section>
  );
}
