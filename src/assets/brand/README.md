# EM Mentorship Official Brand Assets

Place the official uploaded EM Mentorship logo file in this folder (for example, `em-mentorship-logo.png` or `em-mentorship-logo.svg`) and set `OFFICIAL_LOGO_ASSET` in `src/data/organization.ts` to `/src/assets/brand/em-mentorship-logo.png`.

Notes:
- Keep the existing `BrandMark` component (`src/components/BrandMark.tsx`) updated if the logo filename or extension differs.
- `vite.config.ts` copies `src/assets` into `dist/src/assets` on build so `/src/assets/brand/...` URLs resolve in both development and production.
- Until the original uploaded logo file is added here, `BrandMark` renders a clean typographic wordmark without falsely presenting an invented crest as the official logo.
