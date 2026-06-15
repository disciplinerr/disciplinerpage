// Faz o `props.theme` ser tipado com o nosso AppTheme em todos os styled-components.
import 'styled-components';
import type { AppTheme } from './theme';

declare module 'styled-components' {
  export interface DefaultTheme extends AppTheme {}
}
