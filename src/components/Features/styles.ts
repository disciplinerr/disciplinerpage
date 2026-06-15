import styled from 'styled-components';

export const Section = styled.section`
  padding: ${({ theme }) => `${theme.spacing(16)} 0`};
`;

export const Heading = styled.div`
  text-align: center;
  max-width: 640px;
  margin: 0 auto ${({ theme }) => theme.spacing(12)};

  h2 {
    font-size: clamp(1.8rem, 4vw, 2.6rem);
    font-weight: 800;
    letter-spacing: -0.02em;
    margin-bottom: ${({ theme }) => theme.spacing(3)};
  }

  p {
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: 1.1rem;
  }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${({ theme }) => theme.spacing(6)};

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

export const Card = styled.article`
  padding: ${({ theme }) => theme.spacing(7)};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.colors.surface};
  transition: transform 0.2s ease, border-color 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: ${({ theme }) => theme.colors.primary};
  }

  h3 {
    font-size: 1.2rem;
    margin: ${({ theme }) => `${theme.spacing(4)} 0 ${theme.spacing(2)}`};
  }

  p {
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: 0.98rem;
  }
`;

export const IconBadge = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  font-size: 1.5rem;
  border-radius: ${({ theme }) => theme.radius.md};
  background: rgba(99, 102, 241, 0.14);
  border: 1px solid ${({ theme }) => theme.colors.border};
`;
