"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowUpRight } from 'lucide-react';
import { SHOPIFY_PRODUCT_URL } from '@/app/urls';

export function ProductCheckout() {
  const productImages = PlaceHolderImages.filter(p => p.id.startsWith('product-image-new')).sort((a, b) => a.id.localeCompare(b.id));
  return (
    <div className="product-panel" id="coin">
      <div className="product-panel-heading"><span className="eyebrow">Your step toward readiness</span><span lang="he">מחצית השקל</span></div>
      <Carousel className="product-carousel" opts={{ loop: true }}>
        <CarouselContent>
          {productImages.map(image => (
            <CarouselItem key={image.id}>
              <div className="product-image"><Image src={image.imageUrl} alt={image.description} fill sizes="(max-width: 760px) 85vw, 350px" className="object-contain" /></div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-3" />
        <CarouselNext className="right-3" />
      </Carousel>
      <div className="product-details">
        <p className="eyebrow">Genuine silver · Minted according to tradition</p>
        <h2>The Machatzis <br />Hashekel</h2>
        <p>A coin in hand. Ready for when the time comes.</p>
        <div className="product-price"><span>$100.00</span><span>per coin</span></div>
        <Link href={SHOPIFY_PRODUCT_URL} target="_blank" rel="noopener noreferrer" className="action-link">Add to Cart <ArrowUpRight size={18} /></Link>
        <p className="checkout-note">Continue to our store to complete your order.</p>
      </div>
    </div>
  );
}
