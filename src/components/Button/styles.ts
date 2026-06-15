import styled, { css } from 'styled-components';

type Variant = 'primary' | 'ghost';

// Botão/link estilizado com duas variantes. Usa transient prop ($variant) para
// não vazar o atributo pro DOM.
export const StyledButton = styled.a<{ $variant: Variant }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing(2)};
  font-weight: ${({ theme }) => theme.font.weightBold};
  font-size: 1rem;
  line-height: 1;
  padding: ${({ theme }) => `${theme.spacing(3.5)} ${theme.spacing(6)}`};
  border-radius: ${({ theme }) => theme.radius.pill};
  transition: transform 0.15s ease, background 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }

  ${({ theme, $variant }) =>
    $variant === 'primary'
      ? css`
          background: ${theme.colors.primary};
          color: #fff;
          box-shadow: ${theme.shadow.glow};

          &:hover {
            background: ${theme.colors.primaryHover};
          }
        `
      : css`
          background: transparent;
          color: ${theme.colors.text};
          border: 1px solid ${theme.colors.border};

          &:hover {
            border-color: ${theme.colors.primary};
            background: ${theme.colors.surface};
          }
        `}
`;
