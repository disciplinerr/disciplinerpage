import type { ReactNode } from 'react';
import { Wrapper } from './styles';

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

// Centraliza o conteúdo respeitando a largura máxima do layout.
export function Container({ children, className }: ContainerProps) {
  return <Wrapper className={className}>{children}</Wrapper>;
}
