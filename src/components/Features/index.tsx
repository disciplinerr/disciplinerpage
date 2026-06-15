import { Container } from '@/components/Container';
import { Section, Heading, Grid, Card, IconBadge } from './styles';

// Dados das features ficam num array — o JSX só itera, sem duplicar markup.
const features = [
  {
    icon: '🎯',
    title: 'Foco no que importa',
    text: 'Um desafio por dia mantém o avanço constante sem sobrecarregar a agenda.',
  },
  {
    icon: '🔥',
    title: 'Consistência visível',
    text: 'Acompanhe sua sequência e veja a disciplina virar resultado ao longo do tempo.',
  },
  {
    icon: '🔒',
    title: 'Conta segura',
    text: 'Autenticação com JWT, senhas com bcrypt e verificação de e-mail anti-enumeration.',
  },
  {
    icon: '📊',
    title: 'Dados no controle',
    text: 'Dashboard reúne progresso e finanças do mês com projeções claras.',
  },
  {
    icon: '⚡',
    title: 'Rápido e leve',
    text: 'Interface enxuta, ícones próprios e navegação direta ao ponto.',
  },
  {
    icon: '🧩',
    title: 'Modular',
    text: 'Cada área é um módulo independente — use o que faz sentido pra você.',
  },
];

// Seção de benefícios em grade responsiva.
export function Features() {
  return (
    <Section id="recursos">
      <Container>
        <Heading>
          <h2>Disciplina não é sorte. É sistema.</h2>
          <p>
            O Discipliner dá a estrutura; você só precisa aparecer todos os dias.
          </p>
        </Heading>
        <Grid>
          {features.map((f) => (
            <Card key={f.title}>
              <IconBadge>{f.icon}</IconBadge>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </Card>
          ))}
        </Grid>
      </Container>
    </Section>
  );
}
