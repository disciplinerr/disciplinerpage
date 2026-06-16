import Head from 'next/head';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { HowItWorks } from '@/components/HowItWorks';
import { Method } from '@/components/Method';
import { Preview } from '@/components/Preview';
import { Stack } from '@/components/Stack';
import { FooterCta } from '@/components/FooterCta';

// Página única: seções na ordem da narrativa do design.
export default function Home() {
  return (
    <>
      <Head>
        <title>Discipliner — Disciplina não se baixa. Se treina.</title>
        <meta
          property="og:title"
          content="Discipliner — Disciplina não se baixa. Se treina."
        />
        <meta
          property="og:description"
          content="Um desafio de matemática e código por dia. Rotina que registra tudo, trilha Backend + DevOps sem atalhos. A IA avalia, nunca resolve. Open-source."
        />
        <meta property="og:type" content="website" />
      </Head>
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Method />
        <Preview />
        <Stack />
      </main>
      <FooterCta />
    </>
  );
}
