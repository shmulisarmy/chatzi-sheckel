import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SHOPIFY_PRODUCT_URL } from '@/app/urls';

export function IntroSection() {
  return (
    <section id="our-purpose" className="purpose-section section-space">
      <div className="site-width purpose-layout">
        <div className="purpose-visual" data-reveal>
          <div className="temple-photo"><Image src="/images/base-hamikdash1.png" alt="A model of the Beis Hamikdash in Jerusalem" fill sizes="(max-width: 760px) 100vw, 40vw" className="object-cover" /></div>
          <p className="image-caption">The Beis Hamikdash <span>Our shared future</span></p>
        </div>
        <div className="purpose-copy">
          <div data-reveal>
            <p className="eyebrow">From anticipation to readiness</p>
            <h2 className="display-heading">A small coin.<br />A profound <em>purpose.</em></h2>
            <p className="lead-copy">Preparation is not only spiritual. At a certain point, it must become practical.</p>
          </div>
          <div className="purpose-chapter" data-reveal>
            <h3>Inspired by the Rebbe’s call.</h3>
            <p>On Shabbos Parshas Vayigash 5747 (1987), the Rebbe spoke of the extraordinary moment we are living in, a time that calls for unity and preparation for the rebuilding of the Beis HaMikdash and the coming of Moshiach.</p>
          </div>
          <div className="purpose-chapter" data-reveal>
            <h3>Ready for the very first mitzvah.</h3>
            <p>If Moshiach were to come today, would we be ready for the very first mitzvah our nation will once again fulfill together; the Korban Tamid? That mitzvah requires the Machatzis Hashekel.</p>
            <p>This is not symbolic. It is a tangible halachic requirement, something that must already be in hand.</p>
          </div>
          <div className="purpose-chapter" data-reveal>
            <h3>Turning hope into action.</h3>
            <p>Rabbi Keller received a directive from the Rebbe to prepare himself to rule together with the Beis Din. This project is part of that charge: turning anticipation into readiness.</p>
            <p>The Machatzis Hashekel enables each of us to move from hope to action: united, prepared, and ready.</p>
            <Link href={SHOPIFY_PRODUCT_URL} target="_blank" rel="noopener noreferrer" className="text-link blue-link">Order your coin <ArrowUpRight size={17} /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
