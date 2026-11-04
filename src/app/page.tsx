"use client";
import { InformationalSections } from '@/components/page-components/informational-sections';
import { ProductCheckout } from '@/components/page-components/product-checkout';
import { Hero } from '@/components/page-components/hero';
import Header from '@/components/header';
import { ScrollEffects } from '@/components/page-components/scroll-effects';
import { RabbiKellerIntro } from '@/components/page-components/rabbi-keller-intro';
import { IntroSection } from '@/components/page-components/intro-section';
import { Analytics } from '@vercel/analytics/react';
import { GoogleAnalytics } from '@next/third-parties/google';

export default function Home() {
  return (
    <>
      <Analytics />
      <GoogleAnalytics gaId="G-4LESCPJW7N" />
      <Header />
      <ScrollEffects />
      <div id="main-content" tabIndex={-1}>
        <Hero />
        <IntroSection />
        <RabbiKellerIntro />

        <section className="knowledge-section section-space">
          <div className="site-width">
            <div className="knowledge-heading" data-reveal>
              <p className="eyebrow">Learn. Understand. Prepare.</p>
              <h2 className="display-heading">Rooted in <em>Torah.</em></h2>
              <p>Explore the sources, find answers, and take your next step.</p>
            </div>
            <div className="knowledge-layout">
              <div className="knowledge-content"><InformationalSections /></div>
              <aside className="coin-sidebar" aria-label="Purchase the Machatzis Hashekel">
                <div className="sticky-product" data-reveal><ProductCheckout /></div>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
