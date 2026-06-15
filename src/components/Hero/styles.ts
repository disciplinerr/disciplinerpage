import styled from 'styled-components';

export const Section = styled.section`
  position: relative;
  padding: ${({ theme }) => `${theme.spacing(28)} 0 ${theme.spacing(20)}`};
  overflow: hidden;

  /* brilho radial de fundo */
  &::before {
    content: '';
    position: absolute;
    inset: -40% 0 auto 0;
    height: 600px;
    background: radial-gradient(
      60% 60% at 50% 0%,
      rgba(99, 102, 241, 0.28) 0%,
      rgba(34, 211, 238, 0.08) 40%,
      transparent 70%
    );
    pointer-events: none;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: ${({ theme }) => `${theme.spacing(22)} 0 ${theme.spacing(14)}`};
  }
`;

export const Content = styled.div`
  position: relative;
  text-align: center;
  max-width: 760px;
  margin: 0 auto;
`;

export const Badge = styled.a`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(2)};
  padding: ${({ theme }) => `${theme.spacing(1.5)} ${theme.spacing(4)}`};
  margin-bottom: ${({ theme }) => theme.spacing(6)};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.85rem;
  font-weight: ${({ theme }) => theme.font.weightMedium};
  transition: border-color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  strong {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

export const Title = styled.h1`
  font-size: clamp(2.4rem, 6vw, 4rem);
  line-height: 1.05;
  font-weight: 800;
  letter-spacing: -0.03em;
  margin-bottom: ${({ theme }) => theme.spacing(5)};

  span {
    background: linear-gradient(
      90deg,
      ${({ theme }) => theme.colors.primary},
      ${({ theme }) => theme.colors.accent}
    );
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

export const Subtitle = styled.p`
  font-size: clamp(1.05rem, 2.4vw, 1.3rem);
  color: ${({ theme }) => theme.colors.textMuted};
  max-width: 620px;
  margin: 0 auto ${({ theme }) => theme.spacing(9)};
`;

export const Actions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing(4)};
  justify-content: center;
  flex-wrap: wrap;
`;
