import styled from 'styled-components';

export const Section = styled.section`
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  padding: 110px 0;
`;

export const Inner = styled.div`
  display: flex;
  flex-direction: column;
  gap: 56px;
`;

export const Head = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const Eyebrow = styled.div`
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 13px;
  letter-spacing: 0.1em;
  color: ${({ theme }) => theme.colors.textFaint};
`;

export const Title = styled.h2`
  margin: 0;
  font-size: clamp(32px, 3.6vw, 46px);
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.08;
  max-width: 680px;
  text-wrap: balance;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
`;

export const Card = styled.div`
  border: 1px solid ${({ theme }) => theme.colors.borderMid};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.colors.surface};
  padding: 30px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition: border-color 0.25s ease, transform 0.25s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.borderHover};
    transform: translateY(-3px);
  }
`;

export const Step = styled.div`
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textFaint};
`;

export const CardTitle = styled.h3`
  margin: 0;
  font-size: 21px;
  font-weight: 700;
  letter-spacing: -0.015em;
`;

export const CardText = styled.p`
  margin: 0;
  font-size: 15px;
  line-height: 1.65;
  color: ${({ theme }) => theme.colors.textMuted};
  text-wrap: pretty;
`;

export const Verdicts = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 4px;
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 12px;
  font-weight: 600;
`;

export const Tag = styled.span<{ $strong?: boolean }>`
  padding: 4px 10px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid
    ${({ theme, $strong }) =>
      $strong ? theme.colors.text : theme.colors.borderHover};
  color: ${({ theme, $strong }) =>
    $strong ? theme.colors.text : theme.colors.textMuted};
`;

export const Note = styled.div`
  border: 1px solid ${({ theme }) => theme.colors.borderMid};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 26px 30px;
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: space-between;

  p {
    margin: 0;
    font-size: 16px;
    line-height: 1.6;
    color: ${({ theme }) => theme.colors.textMuted};
    max-width: 720px;
    text-wrap: pretty;
  }

  strong {
    color: ${({ theme }) => theme.colors.text};
    font-weight: 700;
  }
`;

export const NoteTag = styled.span`
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textFaint};
  letter-spacing: 0.06em;
`;
