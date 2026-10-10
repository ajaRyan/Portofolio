# Add Services Section Spec

## Why
The portfolio needs a dedicated, accessible, and high-impact Services section allowing prospective clients and hiring teams to clearly understand the concrete engineering services offered across platforms (Web, Native Mobile, Desktop C#, ASP.NET Web API, UI Engineering, and Architecture Consulting). This matches the reference screenshot's 3-column card grid visual while complying with the repository's `DESIGN.md` guidelines and antislop principles (editorial contrast, no AI buzzword slop, clean responsive reflow).

## What Changes
- Create `src/data/services.ts` defining a typed `ServiceItem` interface and an array of 6 concrete engineering service offerings, explicitly highlighting ASP.NET Web API for backend services (per user instruction) alongside Desktop (C#/.NET), Mobile (Kotlin/React Native), Modern Web (Next.js/React), UI Engineering, and Systems Architecture.
- Create `src/components/ServicesSection.tsx` rendering:
  - Section header with category label, title ("Services"), and context subtext.
  - Responsive 3-column card grid (`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`).
  - Cards matching the reference layout: clean elevated surfaces, amber icon badge, orange/amber title (`var(--accent)`), clean concise descriptions, and key capability tags.
  - Full keyboard accessibility and dark/light mode token integration adhering to `DESIGN.md`.
- Mount `ServicesSection` in `src/app/page.tsx` right after the Skills/Capabilities matrix and before Experience.
- Update `src/components/Navbar.tsx` to include a navigation link for `/#services` ("Services") so visitors can navigate directly to the new section.

## Impact
- Affected specs: Home page layout, site navigation, services data model.
- Affected code:
  - `src/data/services.ts` (new)
  - `src/components/ServicesSection.tsx` (new)
  - `src/app/page.tsx` (modified)
  - `src/components/Navbar.tsx` (modified)

## ADDED Requirements
### Requirement: Services Data Model
The system SHALL export a TypeScript interface `ServiceItem` and a dataset `services` in `src/data/services.ts` containing 6 concrete services:
1. Web Application Engineering (Next.js, React, TypeScript)
2. Mobile App Development (Kotlin & React Native)
3. Desktop Application Engineering (C#, .NET, WPF/MAUI)
4. Backend API & Microservices (ASP.NET Web API, C#, PostgreSQL)
5. Design Systems & UI Engineering (Tailwind CSS, Fluid Layouts, Accessibility)
6. Architecture & Systems Consulting (Clean Architecture, Performance, Cloud)

#### Scenario: Type Safety and Integrity
- **WHEN** importing `services` in any component
- **THEN** all items must strictly conform to `ServiceItem` with `id`, `title`, `description`, `iconName` (or icon component), and `deliverables` or `tags`.

### Requirement: 3-Column Services Grid UI
The system SHALL render a dedicated `<ServicesSection />` component on the homepage displaying the 6 services in a responsive grid (1 column on mobile, 2 columns on tablet, 3 columns on desktop).

#### Scenario: Visual and Accessibility Compliance
- **WHEN** viewed in dark mode or light mode
- **THEN** cards use `var(--bg-surface)` with `var(--border-subtle)` borders, `var(--accent)` highlighted icons and headers matching the reference visual, and comply with WCAG AA contrast standards.
- **WHEN** rendered on mobile screens (<768px)
- **THEN** cards stack cleanly in a single column without horizontal overflow.

### Requirement: Page & Navigation Integration
The system SHALL expose the section via anchor `#services` on the home page and in the top navigation menu.

#### Scenario: User Navigation
- **WHEN** a user clicks "Services" in the navbar
- **THEN** the viewport smoothly scrolls to the Services section.

## MODIFIED Requirements
### Requirement: Homepage Structure
Modified `src/app/page.tsx` to insert `<ServicesSection />` between `<SkillsMatrix />` and `<ExperienceTimeline />`.

### Requirement: Navbar Links
Modified `src/components/Navbar.tsx` to include `{ href: "/#services", label: "Services" }`.

## REMOVED Requirements
None.
