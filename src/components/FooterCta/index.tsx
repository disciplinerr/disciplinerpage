import { Container } from '@/components/Container';
import { Button } from '@/components/Button';
import { GitHubIcon } from '@/components/GitHubIcon';
import { Reveal } from '@/components/Reveal';
import { T } from '@/components/T';
import { site, asset } from '@/config/site';
import { Foot, Inner, Cta, Headline, MetaRow } from './styles';

// Rodapé/CTA final: a chamada forte do design + link do repositório.
export function FooterCta() {
  return (
    <Foot>
      <Container>
        <Inner>
          <Reveal>
            <Cta>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset('/logo.svg')}
                alt="Discipliner"
                width={56}
                height={56}
              />
              <Headline>
                <T
                  pt="O código está aberto. A desculpa, não."
                  en="The code is open. The excuse isn't."
                />
              </Headline>
              <Button
                href={site.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
              >
                <GitHubIcon size={17} />
                <T pt="Clonar no GitHub" en="Clone on GitHub" />
              </Button>
            </Cta>
          </Reveal>

          <MetaRow>
            <span>Discipliner · open-source</span>
            <span>
              <T
                pt="Feito para treinar disciplina, não para agradar."
                en="Built to train discipline, not to feel good."
              />
            </span>
          </MetaRow>
        </Inner>
      </Container>
    </Foot>
  );
}
