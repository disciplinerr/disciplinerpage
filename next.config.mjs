// GitHub Pages serve arquivos estáticos: usamos `output: 'export'` para gerar
// HTML/CSS/JS prontos em `out/`. O basePath vem do workflow (NEXT_PUBLIC_BASE_PATH)
// porque project pages ficam em https://<org>.github.io/discipliner/ — sem isso
// os assets (_next/...) quebram em 404.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // trailingSlash gera /pasta/index.html — evita 404 de rotas no Pages.
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  // next/image otimizado depende de servidor; no export precisa ser unoptimized.
  images: { unoptimized: true },
  // Ativa o transform SWC do styled-components (SSR + displayName consistente).
  compiler: { styledComponents: true },
  reactStrictMode: true,
};

export default nextConfig;
