import styled from 'styled-components';

export const Section = styled.section`
  padding: ${({ theme }) => `${theme.spacing(20)} 0`};
`;

export const Box = styled.div`
  position: relative;
  text-align: center;
  padding: ${({ theme }) => `${theme.spacing(16)} ${theme.spacing(6)}`};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: linear-gradient(
    180deg,
    ${({ theme }) => theme.colors.surface},
    ${({ theme }) => theme.colors.bg}
  );
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(
      50% 80% at 50% 0%,
      rgba(99, 102, 241, 0.25),
      transparent 70%
    );
    pointer-events: none;
  }

  h2 {
    position: relative;
    font-size: clamp(1.8rem, 4vw, 2.8rem);
    font-weight: 800;
    letter-spacing: -0.02em;
    margin-bottom: ${({ theme }) => theme.spacing(4)};
  }

  p {
    position: relative;
    color: ${({ theme }) => theme.colors.textMuted};
    max-width: 520px;
    margin: 0 auto ${({ theme }) => theme.spacing(9)};
    font-size: 1.1rem;
  }
`;

export const Actions = styled.div`
  position: relative;
  display: flex;
  gap: ${({ theme }) => theme.spacing(4)};
  justify-content: center;
  flex-wrap: wrap;
`;
