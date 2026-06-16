import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { StyledButton } from './styles';

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: 'primary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
};

// CTA da landing estática: todo botão é um <a>.
export function Button({
  variant = 'primary',
  size = 'md',
  children,
  ...rest
}: ButtonProps) {
  return (
    <StyledButton $variant={variant} $size={size} {...rest}>
      {children}
    </StyledButton>
  );
}
