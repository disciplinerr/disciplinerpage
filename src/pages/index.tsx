import Head from 'next/head';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { Modules } from '@/components/Modules';
import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';
import { site } from '@/config/site';

// Página única: compõe as seções na ordem da narrativa de venda.
export default function Home() {
  return (
    <>
      <Head>
        <title>{`${site.name} — ${site.tagline}`}</title>
        <meta property="og:title" content={`${site.name} — ${site.tagline}`} />
        <meta
          property="og:description"
          content="Desafios diários, rotina, controle financeiro e inglês técnico num só app."
        />
        <meta property="og:type" content="website" />
      </Head>
      <Header />
      <main>
        <Hero />
        <Features />
        <Modules />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
