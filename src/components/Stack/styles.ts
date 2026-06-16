import styled from 'styled-components';

export const Section = styled.section`
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  padding: 110px 0;
`;

export const Inner = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  gap: 64px;
  align-items: start;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
    gap: 40px;
  }
`;

export const Aside = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  position: sticky;
  top: 104px;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    position: static;
  }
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
  text-wrap: balance;
`;

export const Lead = styled.p`
  margin: 0;
  font-size: 16px;
  line-height: 1.65;
  color: ${({ theme }) => theme.colors.textMuted};
  text-wrap: pretty;
`;

export const Terminal = styled.div`
  margin-top: 8px;
  border: 1px solid ${({ theme }) => theme.colors.borderMid};
  border-radius: 10px;
  background: ${({ theme }) => theme.colors.surfaceAlt};
  padding: 16px 18px;
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.9;

  span {
    color: ${({ theme }) => theme.colors.textFaint};
  }
`;

export const Table = styled.div`
  display: flex;
  flex-direction: column;
  font-family: ${({ theme }) => theme.font.mono};
`;

export const Row = styled.div`
  display: grid;
  grid-template-columns: 130px 1fr;
  gap: 18px;
  padding: 17px 4px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  font-size: 13.5px;

  &:last-child {
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
    gap: 4px;
  }
`;

export const Key = styled.span`
  color: ${({ theme }) => theme.colors.textFaint};
`;

export const Val = styled.span`
  color: ${({ theme }) => theme.colors.text};
`;
