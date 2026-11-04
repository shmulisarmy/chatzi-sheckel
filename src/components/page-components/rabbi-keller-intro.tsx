import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ThumbedVideo } from '../ThumbedVideo';

export function RabbiKellerIntro() {
  const rabbiImage = PlaceHolderImages.find(p => p.id === 'rabbi-keller-portrait');
  return (
    <section id="rabbi-keller" className="guidance-section section-space">
      <div className="site-width">
        <div className="guidance-heading" data-reveal>
          <p className="eyebrow">The inspiration behind the initiative</p>
          <h2 className="display-heading">Guided by a vision.<br /><em>Grounded in action.</em></h2>
        </div>
        <div className="guidance-grid">
          <article className="rabbi-story" data-reveal>
            <div className="rabbi-heading">
              {rabbiImage && <Image src={rabbiImage.imageUrl} alt={rabbiImage.description} width={104} height={120} className="rabbi-portrait" />}
              <div><p className="eyebrow">Torah. Leadership. Preparation.</p><h3>Rabbi Yosef Keller</h3></div>
            </div>
            <p>With a profound dedication to Torah and Mitzvos, Rabbi Keller has been a guiding light in the community for decades. His teachings emphasize the importance of preparing for the coming of Moshiach, not just spiritually, but through practical actions that strengthen our connection to the Bais Hamikdash.</p>
            <p>This campaign is a direct result of his vision to empower every individual to be ready to fulfill the Mitzvah of Machatzis Hashekel immediately, without delay, when the time comes.</p>
            <Link href="/about" className="text-link blue-link">Learn more about Rabbi Keller <ArrowUpRight size={17} /></Link>
          </article>
          <article className="rebbe-story" data-reveal data-delay="140">
            <ThumbedVideo iframeSrc="https://drive.google.com/file/d/15-hHJ5IstaBmimqxM0Hdf2MjP_5tbac_/preview" thumbSrc="/images/rebbe-giving-dollar.png" />
            <div className="rebbe-story-caption"><div><p className="eyebrow">A directive to prepare</p><h3>The Rebbe’s message</h3></div><Link href="/the-rebbes-message" className="round-link" aria-label="Learn more about the Rebbe's message"><ArrowUpRight size={23} /></Link></div>
          </article>
        </div>
      </div>
    </section>
  );
}
