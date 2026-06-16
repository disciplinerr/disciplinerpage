import styled from 'styled-components';

export const Section = styled.section`
  position: relative;
  padding: 128px 0 120px;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 96px 0 80px;
  }
`;

export const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 36px;
`;

export const Eyebrow = styled.div`
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 13px;
  letter-spacing: 0.1em;
  color: ${({ theme }) => theme.colors.textFaint};
`;

export const Title = styled.h1`
  margin: 0;
  font-size: clamp(52px, 7.6vw, 104px);
  line-height: 0.98;
  font-weight: 900;
  letter-spacing: -0.035em;
  max-width: 980px;
  text-wrap: balance;
`;

export const Lead = styled.p`
  margin: 0;
  max-width: 640px;
  font-size: 19px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.textMuted};
  font-weight: 500;
  text-wrap: pretty;
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
`;

export const Stats = styled.div`
  display: flex;
  gap: 28px;
  flex-wrap: wrap;
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 12.5px;
  color: ${({ theme }) => theme.colors.textFaint};
  letter-spacing: 0.04em;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  padding-top: 24px;
  margin-top: 8px;
`;
