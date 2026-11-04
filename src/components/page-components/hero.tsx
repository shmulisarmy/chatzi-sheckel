import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { SHOPIFY_PRODUCT_URL } from '@/app/urls';

export function Hero() {
  return (
    <section className="shekel-hero" aria-labelledby="hero-title">
      <div className="hero-landscape" data-parallax="-0.07">
        <Image src="/images/kosel-2.png" alt="The stones of the Kosel in Jerusalem" fill priority sizes="(max-width: 760px) 100vw, 60vw" className="object-cover" />
      </div>
      <div className="site-width hero-layout">
        <div className="hero-copy">
          <p className="eyebrow" data-reveal>Anticipation. Preparation. Action.</p>
          <h1 id="hero-title" data-reveal data-delay="100">Be ready for<br /><em>Moshiach.</em></h1>
          <p className="hero-subtitle" data-reveal data-delay="180">With a shekel in hand.</p>
          <p className="hero-description" data-reveal data-delay="240">The authentic Machatzis Hashekel coin, prepared according to Halacha for when the time comes.</p>
          <div className="hero-actions" data-reveal data-delay="300">
            <Link href={SHOPIFY_PRODUCT_URL} target="_blank" rel="noopener noreferrer" className="action-link">Order your coin <ArrowUpRight size={18} /></Link>
            <Link href="#our-purpose" className="text-link">Discover the mitzvah <ArrowDown size={16} /></Link>
          </div>
        </div>
        <div className="hero-object" data-reveal data-delay="200">
          <div className="hero-coin" data-parallax="0.16">
            <Image src="/images/silver-coin-2.png" alt="The two sides of the silver Machatzis Hashekel coin, depicting the Menorah and Beis Hamikdash" width={720} height={560} priority sizes="(max-width: 760px) 90vw, 48vw" />
          </div>
          <div className="coin-caption"><span>מחצית השקל</span><span>A tangible step.<br />An eternal connection.</span></div>
        </div>
      </div>
      <div className="site-width hero-footnote"><span>Rooted in Torah. Ready for tomorrow.</span><Link href="#our-purpose">The story behind the coin <ArrowDown size={15} /></Link></div>
    </section>
  );
}
