import { Container } from '@/components/Container';
import { Section, Heading, List, Item, Emoji } from './styles';

const modules = [
  {
    emoji: '✅',
    title: 'Desafio diário',
    text: 'Uma meta clara por dia para manter o ritmo e fechar a sequência.',
  },
  {
    emoji: '🗓️',
    title: 'Rotina',
    text: 'Organize hábitos recorrentes e acompanhe o cumprimento ao longo da semana.',
  },
  {
    emoji: '💰',
    title: 'Controle financeiro',
    text: 'Orçamentos, contas, parcelamentos e metas — com gasto do mês vs. renda fixa.',
  },
  {
    emoji: '🇬🇧',
    title: 'Inglês técnico',
    text: 'Pratique o vocabulário do dia a dia de desenvolvimento de forma contínua.',
  },
];

// Showcase dos módulos entregues no produto.
export function Modules() {
  return (
    <Section id="modulos">
      <Container>
        <Heading>
          <h2>Um app, vários módulos</h2>
        </Heading>
        <List>
          {modules.map((m) => (
            <Item key={m.title}>
              <Emoji>{m.emoji}</Emoji>
              <div>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </div>
            </Item>
          ))}
        </List>
      </Container>
    </Section>
  );
}
