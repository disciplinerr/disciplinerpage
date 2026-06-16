import styled from 'styled-components';

export const RevealRoot = styled.div<{ $visible: boolean }>`
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: ${({ $visible }) => ($visible ? 'none' : 'translateY(18px)')};
  transition: opacity 0.65s ease, transform 0.65s ease;
`;
