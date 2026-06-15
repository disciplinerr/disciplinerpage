import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { StyledButton } from './styles';

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: 'primary' | 'ghost';
  children: ReactNode;
};

// Link de ação. Como é uma landing estática, todo CTA é um <a>.
export function Button({ variant = 'primary', children, ...rest }: ButtonProps) {
  return (
    <StyledButton $variant={variant} {...rest}>
      {children}
    </StyledButton>
  );
}
