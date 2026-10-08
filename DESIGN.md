# DESIGN.md — Visual & Editorial Direction

## 1. Identity & Personality
- **Positioning**: Senior Full-Stack Engineer & Systems Craftsman.
- **Tone**: Editorial, disciplined, quiet confidence, technically rigorous.
- **Philosophy**: Craft over gimmick. No generic AI gradient orbs, no excessive glassmorphism, no fake stats. Every line of UI has purpose.

## 2. Dials (Antislop Specification)
- **ENERGY**: `2` — Measured, focused, high contrast, typography-driven hierarchy.
- **RHYTHM**: `2` — Varied layout structures: editorial narrative hero, rich project cards with architecture breakdowns, dense skill matrix, one-click contact strip.
- **MOTION**: `2` — Smooth physics-based spring entrances, micro-interactions on links/buttons, strict compliance with `prefers-reduced-motion`.

## 3. Color Tokens
Strictly capped palette (neutral base + 1 deliberate warm amber accent for key focal points):

### Light Mode (Clean Editorial Paper)
- `--bg-base`: `#FAF9F6` (warm off-white/porcelain)
- `--bg-surface`: `#FFFFFF` (crisp elevated paper)
- `--bg-subtle`: `#F1F0EC` (subtle contrast blocks)
- `--border-subtle`: `#E5E4DE`
- `--border-strong`: `#D1CFCE`
- `--text-primary`: `#18181B` (deep charcoal/ink, WCAG AAA contrast)
- `--text-secondary`: `#52525B`
- `--text-muted`: `#71717A`
- `--accent`: `#D97706` (warm amber artisan accent)
- `--accent-hover`: `#B45309`

### Dark Mode (Deep Technical Midnight)
- `--bg-base`: `#090D14` (rich deep slate midnight)
- `--bg-surface`: `#0F1523` (elevated surface)
- `--bg-subtle`: `#161F33` (subtle highlights)
- `--border-subtle`: `#1F2B44`
- `--border-strong`: `#2E3E61`
- `--text-primary`: `#F8FAFC` (pure crisp slate)
- `--text-secondary`: `#94A3B8`
- `--text-muted`: `#64748B`
- `--accent`: `#F59E0B` (warm amber highlight)
- `--accent-hover`: `#FBBF24`

## 4. Typography System
- **Headings & Primary Display**: Clean neo-grotesque sans-serif (`system-ui`, `-apple-system`, `Inter`, `Geist Sans`).
- **Body & Editorial Copy**: High-legibility sans with fluid font scaling (`clamp()`) and strict line-length capping (`max-w-prose` / ~65 characters).
- **Code, Metrics & Technical Badges**: Monospace font (`ui-monospace`, `JetBrains Mono`, `Geist Mono`, `monospace`).

## 5. Responsive & Layout Rules
- **Container**: `max-w-5xl mx-auto px-4 sm:px-6 lg:px-8`.
- **Breakpoints**: Mobile-first with smooth reflows at 640px (`sm`) and 768px (`md`). No desktop elements squeezed without stacking.
- **Touch Targets**: All interactive buttons, chips, and links maintain minimum $44 \times 44\text{px}$ touch targets.
- **Zero Overflow**: Defensive viewport wrapping with `overflow-x-clip`.
