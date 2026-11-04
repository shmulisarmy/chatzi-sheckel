"use client";

import { useEffect } from 'react';

/** Progressive enhancement: content remains visible without JavaScript or motion support. */
export function ScrollEffects() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cleanup = () => {};

    function setup() {
      cleanup();
      if (preference.matches) return;
      const animations: Animation[] = [];
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          animations.push(element.animate(
            [{ opacity: 0, transform: 'translateY(32px)' }, { opacity: 1, transform: 'translateY(0)' }],
            { duration: 850, delay: Number(element.dataset.delay || 0), easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' }
          ));
          observer.unobserve(element);
        });
      }, { threshold: 0.08 });
      document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));
      const layers = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
      let frame = 0;
      function update() {
        frame = 0;
        layers.forEach(element => {
          const bounds = (element.closest('section') || element.parentElement!).getBoundingClientRect();
          if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;
          const travel = Math.max(-40, Math.min(40, -bounds.top * Number(element.dataset.parallax)));
          element.style.setProperty('--travel', `${travel}px`);
        });
        const max = document.documentElement.scrollHeight - window.innerHeight;
        document.documentElement.style.setProperty('--reading-progress', String(max > 0 ? window.scrollY / max : 0));
      }
      function onScroll() {
        if (!frame) frame = requestAnimationFrame(update);
      }
      update();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      cleanup = () => {
        observer.disconnect();
        animations.forEach(animation => animation.cancel());
        cancelAnimationFrame(frame);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        layers.forEach(element => element.style.removeProperty('--travel'));
        document.documentElement.style.removeProperty('--reading-progress');
      };
    }
    setup();
    preference.addEventListener('change', setup);
    return () => { cleanup(); preference.removeEventListener('change', setup); };
  }, []);
  return null;
}
