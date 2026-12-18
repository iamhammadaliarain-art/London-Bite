# London Bite Luxury Experience — Steps 2–5

## Important release boundary
This GitHub repository is **not** the production Cloudflare Sites Worker source repository. Its main branch is the legacy storefront; do not merge this package as a production deployment. The upgrade was built against the exact published Sites Worker v103 commit `df8d8cd958b2dad31edc2a1cdb5e3346d0be91c4`. This branch contains the complete changed Worker source files and a verified reversible patch for that exact baseline. No production changes, no DNS/TLS changes, no actual orders or Bill 21 replay.

## Apply to the actual Sites Worker source
From a clean checkout of the exact published source commit, on a new isolated feature branch, run `git apply --check /absolute/path/luxury.patch` then `git apply /absolute/path/luxury.patch`. Verify `pnpm install --frozen-lockfile`, `pnpm build`, `pnpm exec tsc --noEmit`. This package intentionally does not overwrite the separate legacy app. Do not apply against a different source without reviewing rebasing conflicts.

## QA evidence
Worker build and TypeScript checks passed. Isolated tests passed for pricing, delivery policy/address, kitchen/drinks, Friday deal, SEO routes (including SSR review cards), scheduling, guest checkout/auth, private order tracking and idempotency. Desktop local preview rendered real images; flip card, cart quantity and reward progress tested. The preview lacked a connected store database; did not place a real order. The legacy integration suite expects 70 products while the current catalog returns 88; the test stopped there. Cross-project POS/points bridge tests need the separate iPOS built Worker. Physical-device iOS/Android, production CORS and true dispatch remain release gates. Browser extension injected a hydration attribute warning unrelated to website markup. Do not mark this production-ready until an isolated production-like preview verifies these gates.

## Modified source files
- `app/cart-motion.tsx`
- `app/customer-reviews.css`
- `app/customer-reviews.tsx`
- `app/luxury-club.tsx`
- `app/luxury-experience.css`
- `app/luxury-motion.tsx`
- `app/luxury-ordering.tsx`
- `app/storefront-hero.tsx`
- `app/storefront-reviews-link.tsx`
- `app/storefront.tsx`
- `package.json`
- `pnpm-lock.yaml`

## Rollback
Reverse the patch only on the matching upgraded checkout, or restore the previously published version if it has been deployed. Do not change the production hostname, TLS, security, or existing dispatch configuration.
