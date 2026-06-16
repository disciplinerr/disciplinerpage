import styled from 'styled-components';

// Wrapper de largura máxima reaproveitado por todas as seções (1120px).
export const Wrapper = styled.div`
  width: 100%;
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  padding-inline: ${({ theme }) => theme.layout.gutter};
`;
