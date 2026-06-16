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
  max-width: 760px;
  text-wrap: balance;
`;

export const Lead = styled.p`
  margin: 0;
  max-width: 680px;
  font-size: 16.5px;
  line-height: 1.65;
  color: ${({ theme }) => theme.colors.textMuted};
  text-wrap: pretty;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
`;

export const Card = styled.div`
  border: 1px solid ${({ theme }) => theme.colors.borderMid};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.colors.surface};
  padding: 28px 26px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: border-color 0.25s ease, transform 0.25s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.borderHover};
    transform: translateY(-3px);
  }
`;

export const Badge = styled.div<{ $strong?: boolean }>`
  align-self: flex-start;
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 11.5px;
  letter-spacing: 0.08em;
  padding: 4px 9px;
  border-radius: ${({ theme }) => theme.radius.sm};
  color: ${({ theme, $strong }) =>
    $strong ? theme.colors.text : theme.colors.textFaint};
  border: 1px solid
    ${({ theme, $strong }) =>
      $strong ? theme.colors.borderStrong : theme.colors.borderMid};
`;

export const CardTitle = styled.h3`
  margin: 6px 0 0;
  font-size: 19px;
  font-weight: 700;
  letter-spacing: -0.01em;
`;

export const CardText = styled.p`
  margin: 0;
  font-size: 14.5px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.textMuted};
  text-wrap: pretty;
`;
