# Chatzi Shekel redesign

Branch: `codex/scroll-redesign`. This is a local redesign; it has not been deployed.

The palette remains navy, blue, silver, and white, with the existing Playfair Display / PT Sans pairing. The hero centers the actual silver coins over the Kosel. The introduction pairs a sticky Beis Hamikdash image with the original message, followed by Rabbi Keller, the video, sources, endorsements, FAQs, and purchase panel. About and the Rebbe’s Message share the same visual language.

Campmor reference: https://www.campmor.com/. Successive scroll screenshots showed soft opacity and upward entrances. This version uses those entrances, short staggered delays, and restrained coin/background parallax. Native IntersectionObserver, Web Animations, and one animation-frame-throttled scroll listener handle the motion; no dependency was added. Reduced-motion preferences disable the enhancement, including when changed while the page is open. Content is visible without animation.

## Preserved behavior

- Existing sources and all 11 FAQ questions and answers, including show-more/show-less and weight details.
- Endorsement image, Rabbi Keller information, video source, and Rebbe conversation.
- About, Rebbe’s Message, source, FAQ, and contact navigation.
- Existing $100 price, product carousel, and Shopify product destination.
- Email/WhatsApp contacts, existing analytics, and server/database behavior.

The previously inactive introduction order button now links to the existing Shopify product. The video thumbnail is a keyboard-operable button with a labeled, correctly contained player. The mobile menu image now uses an existing asset. Decorative looping bricks on About were replaced with the existing Beis Hamikdash photograph.

## Verification

- `npm run typecheck` passes. Small existing typing errors in image metadata, the disabled design-comment utility, and the Tailwind plugin were corrected.
- `npm run build` passes. The existing metadataBase warning remains; publication metadata was outside this visual change.
- `node scripts/check-scroll-effects.cjs` passes: reveal entry, parallax bounds, progress, initial/live reduced motion, and cleanup.
- Browser checks on the production build at 375×812, 768×1024, 1280×720, and 1440×1000. No horizontal overflow at the checked widths.
- Mobile menu opens, navigates, and closes. FAQ expands from 3 to 11 items, answers open, and show-less restores 3. Coin carousel changes slides. Video control loads the original Drive player.
- Product destinations and contact links retained. No purchase, contact submission, or database mutation was performed.

Review locally with `npm run dev` at http://localhost:9002. To serve the production build, use `npm run build` followed by `npm run start -- -p 9002`.
