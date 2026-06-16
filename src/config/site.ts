// Constantes da landing num só lugar — trocar link/URL sem caçar nos componentes.
export const site = {
  name: 'Discipliner',
  repoUrl: 'https://github.com/disciplinerr/discipliner',
  releasesUrl: 'https://github.com/disciplinerr/discipliner/releases',
} as const;

// basePath é inlined em build (var NEXT_PUBLIC_*). Prefixa assets de /public para
// funcionarem sob project page (/discipliner). next/image não aplica esse prefixo
// de forma confiável no static export, então montamos o caminho à mão.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
export const asset = (path: string) => `${basePath}${path}`;
