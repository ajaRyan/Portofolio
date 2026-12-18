# Anti-slop audit 001 follow-up

Date: 2026-12-18
Branch: `feat/parallax-background-scene`
User decision: fix finding 1 only.

## Fix

Renamed the two declarations in `src/app/globals.css` from `--scene-window` to `--bg-scene-window`. This matches the existing `fill="var(--bg-scene-window)"` attributes in the inline SVG symbols, so the cutouts now use the theme token instead of falling back to black.

No other source behavior changed.

## Verification

- `npm run typecheck`: PASS.
- `npm run build`: PASS, compiled and exported 9 pages. ESLint is still not installed, so the build note remains an environment gap.
- Chrome headless light and dark checks: all 7 window cutout nodes compute `rgba(255, 255, 255, 0.7)` in light mode and `rgba(255, 255, 255, 0.24)` in dark mode.
- No console errors or page errors in either theme.
- Horizontal overflow: none at 1440px. Earlier checks at 390px and 768px remain valid because this change only renamed a custom property.
- Dark window cutout over the near silhouette composites to about `#3F3F3F`. White text on that color is 10.53:1, so WCAG AA still passes.
- Earlier interaction click-through remains valid because no interaction code changed.

## Gate re-run

- R-34 PASS: dark scene tokens now produce translucent white cutouts instead of black.
- R-31 PASS: the scene-window reason is applied through one token in both themes.
- R-35 PASS: build, typecheck, browser checks, and recorded interaction click-through completed without errors.

Delivery Gate status: PASS. Finding 2 remains accepted by the user as a verification gap, not a code defect.
