import styled, { css } from 'styled-components';

type Variant = 'primary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

const sizes: Record<Size, ReturnType<typeof css>> = {
  sm: css`
    font-size: 13.5px;
    padding: 9px 16px;
    border-radius: 9px;
  `,
  md: css`
    font-size: 15px;
    padding: 14px 24px;
    border-radius: 11px;
  `,
  lg: css`
    font-size: 16px;
    padding: 16px 30px;
    border-radius: 12px;
  `,
};

// Link de ação. Monocromático: primary é branco sólido, ghost é contorno.
export const StyledButton = styled.a<{ $variant: Variant; $size: Size }>`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: ${({ $variant }) => ($variant === 'primary' ? 700 : 600)};
  line-height: 1;
  white-space: nowrap;
  transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease;

  ${({ $size }) => sizes[$size]}

  ${({ theme, $variant }) =>
    $variant === 'primary'
      ? css`
          background: ${theme.colors.text};
          color: ${theme.colors.bg};

          &:hover {
            background: ${theme.colors.hoverBtn};
            transform: translateY(-1px);
          }
        `
      : css`
          background: transparent;
          color: ${theme.colors.text};
          border: 1px solid ${theme.colors.borderStrong};

          &:hover {
            border-color: ${theme.colors.textFaint};
          }
        `}
`;
