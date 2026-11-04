import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Header from '@/components/header';
import { ScrollEffects } from '@/components/page-components/scroll-effects';
import { SHOPIFY_PRODUCT_URL } from '@/app/urls';

export default function AboutPage() {
  return (
    <>
      <Header />
      <ScrollEffects />
      <div id="main-content" tabIndex={-1} className="inner-page">
        <div className="site-width inner-page-heading" data-reveal>
          <p className="eyebrow">The purpose behind the coin</p>
          <h1 className="display-heading">Anticipation becomes <em>action.</em></h1>
        </div>
        <div className="site-width purpose-layout about-layout">
          <div className="purpose-visual" data-reveal>
            <div className="temple-photo"><Image src="/images/base-hamikdash1.png" alt="A model of the Beis Hamikdash in Jerusalem" fill sizes="(max-width: 760px) 100vw, 40vw" className="object-cover" /></div>
            <p className="image-caption">The Beis Hamikdash <span>Preparing, together.</span></p>
          </div>
          <div className="inner-prose about-prose" data-reveal data-delay="120">
            <p className="lead-copy">As the times of Moshiach and the building of the Beis Hamikdash are closer each day, we must each do our part in being prepared...</p>
            <p>This project was inspired by the teachings of Rabbi Keller, who emphasizes that preparation for the final redemption is not merely a spiritual endeavor, but a practical one. Just as our ancestors contributed the Machatzis Hashekel for the construction and maintenance of the Tabernacle and later the Holy Temple, we too can take a tangible step to connect with this eternal Mitzvah.</p>
            <p>By acquiring a genuine silver Machatzis Hashekel coin, you are not just buying a piece of silver. You are acquiring a tool, a ready-to-use vessel to fulfill a biblical commandment at the earliest possible moment. You are making a statement that you are ready and waiting for the day when the service in the Beis Hamikdash is restored.</p>
            <Link href={SHOPIFY_PRODUCT_URL} target="_blank" rel="noopener noreferrer" className="action-link">Order your coin <ArrowUpRight size={18} /></Link>
          </div>
        </div>
      </div>
    </>
  );
}
