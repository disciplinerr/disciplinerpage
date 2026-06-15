import styled from 'styled-components';

export const Section = styled.section`
  padding: ${({ theme }) => `${theme.spacing(16)} 0`};
  background: ${({ theme }) => theme.colors.bgElevated};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

export const Heading = styled.div`
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing(12)};

  h2 {
    font-size: clamp(1.8rem, 4vw, 2.6rem);
    font-weight: 800;
    letter-spacing: -0.02em;
  }
`;

export const List = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: ${({ theme }) => theme.spacing(5)};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

export const Item = styled.article`
  display: flex;
  gap: ${({ theme }) => theme.spacing(4)};
  padding: ${({ theme }) => theme.spacing(6)};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.colors.bg};

  h3 {
    font-size: 1.15rem;
    margin-bottom: ${({ theme }) => theme.spacing(1.5)};
  }

  p {
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: 0.97rem;
  }
`;

export const Emoji = styled.span`
  font-size: 1.6rem;
  line-height: 1;
  flex-shrink: 0;
`;
