# London Bite — editorial storefront release candidate

**Release boundary:** the GitHub/Vercel project is a legacy Next.js storefront, not the production Cloudflare Sites Worker repository. This feature branch contains a complete Worker patch based on the published v103 commit `df8d8cd958b2dad31edc2a1cdb5e3346d0be91c4`, all modified Worker files, and a separate read-only Vercel visual review application at `/luxury-preview/index.html`. Do not merge this branch to deploy the production Worker.

## Build failure
Commit `4e900e1` included the archived Worker TypeScript files in the legacy Next.js root typecheck, generating 68 errors from the different application module graph. The root tsconfig excludes the archive. Both applications are built independently; the Worker is typechecked directly. The new native motion controller uses no new external animation dependency.

## Worker release
From the matching Worker checkout on an isolated branch, use `git apply --check luxury.patch`, then `git apply luxury.patch`, `pnpm install --frozen-lockfile`, `pnpm build`, and `pnpm exec tsc --noEmit`. The patch contains the full editorial header and hero, category controls, menu cards, metallic card, checkout sheet and reward styling, and review presentation. Pricing, API endpoints, guest checkout, membership, tracking, scheduling, dispatch, PWA and SEO route code are retained.

## Vercel review application
The static review bundle is compiled from the same Worker storefront React components, using existing repository menu data and delivery policies. It intentionally substitutes an isolated read-only adapter: catalogue and cart interaction can be reviewed, but no order, account, payment, tracking request or printer job can be sent. Photos use the current public brand asset URLs. The preview is noindex and not a production API integration. To regenerate, copy `review-preview/` from this archive into the upgraded Worker checkout, run `pnpm exec vite build --config review-preview/vite.config.mjs`, then copy `review-preview-output/` into the legacy Next project's `public/luxury-preview/`. Do not install the preview as a PWA.

## Release gates
Use a production-like isolated Worker preview with seeded D1, verify real device iOS/Android, live availability, auth, guest checkout through a designated test sink, review requests, and site SEO before any production promotion. No production release, actual checkout, Bill 21 replay, DNS/TLS/security modification is authorised by this review branch. Roll back by reversing the patch on its matching baseline or restoring the prior Worker version if separately deployed.

## Production release — 19 December 2026
Cloudflare Sites Worker v104 is published from the authoritative Sites repository commit `e90d964394c8431dc40735f8e08aa3d9f8b326fa`; v103 is retained for rollback. The application patch and complete files include the final type-safe reward display and review-cache updates. Production Worker tests passed against isolated D1 and actual built iPOS/staff Workers, including duplicate-order protection and print queue idempotency. No live order or print job was submitted. The GitHub/Vercel preview remains a separate read-only visual review, never the production checkout. Existing legacy lint findings remain in unchanged areas; the new luxury components pass targeted ESLint. The deployed Worker builds and typechecks successfully. Native scroll remains deliberate; no GSAP/Lenis ticker is required.

## December visual follow-up
`december-v106.patch` applies after the app patch / authoritative Sites v104 commit `e90d964394c8431dc40735f8e08aa3d9f8b326fa`. It restores the original December logo, seasonal banner and full public storefront snowfall, and makes meal offers and recommended extras landscape scrollable cards. The existing Pakistan-time campaign expiry remains intact. Source commit `b79ac1302e8db55014d5b852e78768ec7d77f029` was built and tested separately for the actual Sites Worker. The isolated legacy Vercel visual review is not the live checkout.

## December 19 — v109 release candidate
This patch is based exclusively on authoritative Sites Worker v109 (b95da103e84819c68067ade968371d8707b38abc). Do not deploy the legacy Vercel app to londonbite.com. From an isolated checkout of that exact Worker commit, run:
```sh
git apply --check /path/to/London-Bite/sites-worker-luxury/v109-luxury-image-season.patch
git apply /path/to/London-Bite/sites-worker-luxury/v109-luxury-image-season.patch
mkdir -p public/assets/menu-optimized
cp /path/to/London-Bite/public/luxury-preview/menu-optimized/*.webp public/assets/menu-optimized/
```
The complete modified text and font files are in complete-files; the fingerprinted WebP files are shared with the visual preview. The actual Worker build and TypeScript passed, along with SEO and guest checkout tests using isolated test data. All 73 sampled live menu assets worked but were served with max-age=0 and must-revalidate; 56 source photos (14.36 MB) now have two responsive WebP sizes, with the small variants totalling 1.58 MB. The scoped static _headers rule requests immutable caching for content-hashed variants. This header and actual customer latency still require verification after production publishing. The original catalogue and backend files are unchanged. The review bundle has no order transmission; it renders a local PREVIEW-ONLY confirmation, with contact/dispatch disabled. Vercel is a visual preview only.
The 2-hour scheduled GitHub workflow is read-only. GitHub schedules execute from the default branch, so this file must be promoted independently to main before automatic runs begin. The previous health workflow is unchanged.
