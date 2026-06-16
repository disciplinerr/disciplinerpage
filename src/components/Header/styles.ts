import styled from 'styled-components';

export const Bar = styled.header`
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(10, 10, 10, 0.82);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

export const Inner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  height: ${({ theme }) => theme.layout.headerHeight};
`;

export const Brand = styled.a`
  display: flex;
  align-items: center;
  gap: 11px;

  span {
    font-weight: 800;
    font-size: 17px;
    letter-spacing: -0.01em;
  }
`;

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 26px;
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;

  a {
    color: ${({ theme }) => theme.colors.textMuted};
    transition: color 0.2s ease;

    &:hover {
      color: ${({ theme }) => theme.colors.text};
    }
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    display: none;
  }
`;

export const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

export const LangSwitch = styled.div`
  display: flex;
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.radius.md};
  overflow: hidden;
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 11px;
  font-weight: 600;
`;

export const LangButton = styled.button<{ $active: boolean }>`
  border: none;
  cursor: pointer;
  padding: 7px 11px;
  font: inherit;
  transition: background 0.2s ease, color 0.2s ease;
  background: ${({ theme, $active }) =>
    $active ? theme.colors.text : 'transparent'};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.bg : theme.colors.textMuted};
`;
