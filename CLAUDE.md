# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

**Start dev server:**
```bash
npm run dev
```
Server runs on `http://localhost:3000`

**Build for production:**
```bash
npm run build
```

**Preview production build:**
```bash
npm run preview
```

## Architecture

### Application Structure

This is a **single-page photography portfolio** built with React 19, TypeScript, Vite, and Framer Motion. The app uses **client-side routing** implemented with React state (no router library).

**Navigation Pattern:**
- App.tsx manages page state via `currentPage` string state
- Navbar component accepts `onNavigate` callback to change pages
- Pages are conditionally rendered with AnimatePresence for page transitions
- All page transitions use `opacity` animations with cubic-bezier easing `[0.22, 1, 0.36, 1]`

### Component Architecture

**Key Components:**

1. **ProjectCard** - Individual project preview cards
   - Displays on horizontal scrolling gallery
   - Triggers ProjectOverlay on click
   - Uses grayscale filters that remove on hover
   - Fixed widths: 280px mobile, 420px desktop

2. **ProjectOverlay** - Full-screen project detail view
   - Modal overlay with horizontal scrollable gallery
   - Converts vertical mousewheel to horizontal scroll (`e.deltaY * 3`)
   - Locks body scroll when active
   - Contains: title section, gallery images, end section
   - All sections snap to viewport positions

3. **Navbar** - Fixed header navigation
   - Uses `mix-blend-difference` for contrast on any background
   - Only shows "contact" link (home is accessed via logo)
   - Animated underline follows active page with `layoutId`

### Data Management

**Project Data:**
- All projects defined in `constants.ts` as `PROJECTS` array
- Each project has:
  - `imageUrl`: main preview image
  - `images`: array of gallery images for overlay
  - Metadata: id, number, title, year, category, description
- Currently uses Unsplash placeholder images

### Styling Approach

**CSS Framework:** TailwindCSS loaded via CDN (not installed via npm)

**Typography:**
- Sans-serif: Inter (body text, UI elements)
- Serif: Cormorant Garamond (titles, italic emphasis)
- Both loaded from Google Fonts in index.html

**Design System:**
- Color palette: neutral grays (`neutral-50` to `neutral-900`)
- Animations: all use `[0.22, 1, 0.36, 1]` cubic-bezier easing for consistency
- Spacing: fixed bottom/right positioning at `12` units (48px)
- Typography scale: uppercase tracking-widest for labels, large serif italics for titles

**Scrolling:**
- Horizontal scroll galleries use `no-scrollbar` class (defined globally)
- Snap scrolling with `snap-x` and `snap-start`/`snap-center`/`snap-end`

### Module Resolution

Path alias `@` points to project root (configured in vite.config.ts). Import from root like:
```typescript
import { PROJECTS } from '@/constants';
```

### Framer Motion Patterns

Common animation patterns used throughout:
- Initial page load: `opacity: 0, y: 20` → `opacity: 1, y: 0`
- Staggered animations: delay incremented by index (`0.1 * idx`)
- Hover lift: `whileHover={{ y: -10 }}`
- Image zoom: `whileHover={{ scale: 1.05 }}`
- Progress bars: `scaleX` with `origin-left`

## Important Notes

- **No testing framework** is configured
- **No linting** is configured
- Uses ESM imports via import maps for React dependencies (see index.html)
- Optimized for Vercel deployment
