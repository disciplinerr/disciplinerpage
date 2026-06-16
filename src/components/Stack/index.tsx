import { Container } from '@/components/Container';
import { Reveal } from '@/components/Reveal';
import { T } from '@/components/T';
import {
  Section,
  Inner,
  Aside,
  Eyebrow,
  Title,
  Lead,
  Terminal,
  Table,
  Row,
  Key,
  Val,
} from './styles';

// "Stack": coluna fixa com pitch + tabela técnica monoespaçada.
export function Stack() {
  return (
    <Section id="stack">
      <Container>
        <Inner>
          <Reveal>
            <Aside>
              <Eyebrow>{'// stack'}</Eyebrow>
              <Title>
                <T
                  pt="Ferramentas sérias para um treino sério."
                  en="Serious tools for serious training."
                />
              </Title>
              <Lead>
                <T
                  pt="Tudo containerizado, tudo aberto. Clone, suba com Docker Compose e comece hoje."
                  en="Everything containerized, everything open. Clone it, spin it up with Docker Compose, start today."
                />
              </Lead>
              <Terminal>
                <div>
                  <span>$</span> cp .env.example .env
                </div>
                <div>
                  <span>$</span> docker compose up --build
                </div>
              </Terminal>
            </Aside>
          </Reveal>

          <Reveal>
            <Table>
              <Row>
                <Key>Frontend</Key>
                <Val>Next.js 14 · TypeScript · Tailwind CSS · i18n pt-BR/EN</Val>
              </Row>
              <Row>
                <Key>Backend</Key>
                <Val>FastAPI (Python 3.12) · SQLAlchemy 2 · Alembic</Val>
              </Row>
              <Row>
                <Key>
                  <T pt="Banco" en="Database" />
                </Key>
                <Val>PostgreSQL 16</Val>
              </Row>
              <Row>
                <Key>Auth</Key>
                <Val>JWT (python-jose) + bcrypt</Val>
              </Row>
              <Row>
                <Key>IA</Key>
                <Val>
                  Claude API —{' '}
                  <T
                    pt="só geração e avaliação de desafios"
                    en="challenge generation + evaluation only"
                  />
                </Val>
              </Row>
              <Row>
                <Key>Sandbox</Key>
                <Val>
                  Pyodide + JS —{' '}
                  <T pt="100% no navegador" en="100% client-side" />
                </Val>
              </Row>
              <Row>
                <Key>Infra</Key>
                <Val>
                  Docker Compose (+ Nginx{' '}
                  <T pt="em produção" en="in production" />)
                </Val>
              </Row>
            </Table>
          </Reveal>
        </Inner>
      </Container>
    </Section>
  );
}
