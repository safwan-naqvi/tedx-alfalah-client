Here's the complete Technical Specification Document in Markdown format. You can copy this and save it as `specification.md`:

````markdown
# Technical Specification Document

## Project: TEDx Landing page (Next.js + TypeScript)

**Version:** 1.0  
**Date:** March 2025

---

## 1. EXECUTIVE SUMMARY

Build a responsive, interactive homepage featuring a "Friendly Monster" design pattern with cursor-tracking eyes, floating UI elements, and editorial typography. The design combines playful interactions with professional aesthetics.

**Core Tech Stack:**

- Next.js 16+ (App Router)
- TypeScript 5+
- Tailwind CSS 4
- Framer Motion (for animations)
- gsap

---

---

## 3. TYPE DEFINITIONS

Create `src/types/index.ts`:

```typescript
// Position coordinates
export interface Position {
  x: number;
  y: number;
}

// Eye component props
export interface EyeProps {
  size?: number; // Default: 120px
  pupilSize?: number; // Default: 40px
  className?: string;
  trackingRadius?: number; // Max pupil movement in px
}

// Floating button props
export interface FloatingButtonProps {
  label: string;
  href: string;
  position: {
    top?: string;
    left?: string;
    right?: string;
    bottom?: string;
  };
  delay?: number; // Animation delay in seconds
  variant?: "outline" | "filled";
}

// Mouse tracking hook return type
export interface MousePosition {
  x: number;
  y: number;
  normalizedX: number; // -1 to 1 (screen center relative)
  normalizedY: number; // -1 to 1
}
```
````

---

## 4. COMPONENT SPECIFICATIONS

### 4.1 Eye Tracking System

**File:** `src/components/hero/Eye.tsx`

**Logic Requirements:**

- Track mouse position relative to eye center
- Calculate angle and distance
- Constrain pupil movement to circular boundary
- Smooth interpolation (lerp) for natural movement

**Math Specification:**

```typescript
// Calculate pupil position based on mouse
function calculatePupilPosition(
  mouseX: number,
  mouseY: number,
  eyeCenterX: number,
  eyeCenterY: number,
  maxRadius: number,
) {
  const dx = mouseX - eyeCenterX;
  const dy = mouseY - eyeCenterY;
  const angle = Math.atan2(dy, dx);
  const distance = Math.min(Math.sqrt(dx * dx + dy * dy), maxRadius);

  return {
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance,
  };
}
```

**Styling:**

- Sclera (white part): `bg-white rounded-full shadow-inner`
- Pupil (black part): `bg-black rounded-full`
- Eye container: `relative overflow-hidden`

### 4.2 Monster Face Container

**File:** `src/components/hero/MonsterFace.tsx`

**Design Specs:**

- **Shape:** Semi-circle or organic blob (SVG path or CSS `border-radius` trick)
- **Color:** `#D4F542` (Lime Green) - exact hex from video
- **Size:** `width: 85vw`, `height: 70vh` (desktop), `height: 50vh` (mobile)
- **Position:** Fixed to bottom, centered
- **Border radius (if CSS blob):** `border-radius: 50% 50% 0 0 / 100% 100% 0 0`

**Eyes Placement:**

- Two eyes positioned at `top: 25%` of the green container
- Horizontal spacing: `gap: 20px` between eyes
- Responsive: Scale down on mobile (`scale-75`)

### 4.3 Floating Navigation

**File:** `src/components/hero/FloatingNav.tsx`

**Buttons Configuration:**

```typescript
const floatingButtons = [
  { label: "DUCK ENGLISH", position: { top: "10%", left: "5%" }, delay: 0 },
  { label: "CONTACT", position: { top: "15%", right: "10%" }, delay: 0.2 },
  { label: "STUDY WITH US", position: { top: "8%", right: "25%" }, delay: 0.4 },
  {
    label: "QUICK",
    position: { top: "20%", left: "45%" },
    delay: 0.6,
    variant: "filled",
  },
  { label: "CONTACT", position: { top: "12%", left: "15%" }, delay: 0.8 },
];
```

**Animation:**

- Floating effect: `translateY` oscillation
- Duration: `3s` infinite
- Easing: `ease-in-out`
- Amplitude: `10px` up and down

**Button Styling:**

- Pill shape: `rounded-full px-6 py-2`
- Outline variant: `border-2 border-[#D4F542] text-black bg-transparent`
- Filled variant: `bg-[#D4F542] text-black border-2 border-[#D4F542]`
- Hover: `scale-105` transition

### 4.4 Hero Typography

**File:** `src/components/hero/HeroText.tsx`

**Content:**

```typescript
const headline = {
  line1: "Don't",
  line2: "Hesitate",
  line3: "to Reach Out!",
};
```

**Font Specifications:**

- **Primary Font:** Playfair Display (Google Fonts) or Cormorant Garamond
- **Weights:** 400 (Regular) for lines 1 & 3, 700 (Bold) for line 2
- **Sizes:**
  - Desktop: `text-7xl` (72px) to `text-8xl` (96px)
  - Mobile: `text-4xl` to `text-5xl`
- **Color:** `text-black`
- **Text Align:** Center
- **Z-Index:** Above green shape (`z-20`)

**Description Text:**

- Font: Inter or system sans-serif
- Size: `text-base` (16px) to `text-lg` (18px)
- Color: `text-black/80`
- Max-width: `max-w-xl`
- Position: Bottom section of green area or just below

---

## 5. CUSTOM HOOKS

**File:** `src/components/hooks/useMousePosition.ts`

**Requirements:**

- Track global mouse position
- Calculate normalized values (-1 to 1) relative to screen center
- Throttle updates to 60fps (16ms) for performance
- Handle SSR (return default values during server render)

**Interface:**

```typescript
export function useMousePosition(): MousePosition {
  // Implementation with window event listeners
  // Return { x, y, normalizedX, normalizedY }
}
```

---

## 6. GLOBAL STYLES & CONFIG

**File:** `src/app/globals.css`

**CSS Variables:**

```css
:root {
  --color-lime: #d4f542;
  --color-lime-dark: #b8d43a;
  --color-bg: #ffffff;
  --color-text: #000000;
  --font-serif: "Playfair Display", serif;
  --font-sans: "Inter", sans-serif;
  --eye-size: 120px;
  --pupil-size: 40px;
}
```

**Animations:**

```css
@keyframes float {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}
```

---

## 7. RESPONSIVE BREAKPOINTS

**Desktop (1024px+):**

- Full eye size (120px)
- Floating buttons visible
- Side-by-side eye layout

**Tablet (768px - 1023px):**

- Scale eyes to 80%
- Reduce floating button count
- Maintain layout

**Mobile (< 768px):**

- Scale eyes to 60%
- Stack floating buttons vertically on right side
- Reduce headline size significantly
- Green shape takes 95% width

---

## 8. DEPENDENCIES

**Required npm packages:**

```bash
npm install framer-motion lucide-react
# or
yarn add framer-motion lucide-react
```

**Google Fonts (add to layout.tsx):**

```typescript
import { Playfair_Display, Inter } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});
```

---

## 9. PERFORMANCE REQUIREMENTS

1. **Eye Tracking:**
   - Use `transform: translate3d()` for GPU acceleration
   - Throttle mouse events to RAF (Request Animation Frame)
   - Debounce resize events

2. **Images:**
   - Use Next.js `<Image>` component
   - Optimize SVGs (if used for blob shape)

3. **Animation:**
   - Use `will-change: transform` on animated elements
   - Respect `prefers-reduced-motion` media query

---

## 10. ACCESSIBILITY

1. **Reduced Motion:**

   ```css
   @media (prefers-reduced-motion: reduce) {
     .animate-float {
       animation: none;
     }
     /* Disable eye tracking, center pupils instead */
   }
   ```

2. **Contrast:** Ensure text on green background meets WCAG AA (4.5:1 ratio). Use black text on lime green.

3. **Focus States:** All floating buttons must have visible focus rings.

---

## 11. IMPLEMENTATION CHECKLIST

- [ ] Set up Next.js project with TypeScript and Tailwind
- [ ] Install Framer Motion
- [ ] Create type definitions file
- [ ] Implement useMousePosition hook with SSR safety
- [ ] Build Eye component with tracking logic
- [ ] Build MonsterFace container with green blob shape
- [ ] Implement FloatingNav with animation variants
- [ ] Add HeroText with proper font loading
- [ ] Implement responsive breakpoints
- [ ] Add reduced motion support
- [ ] Test on mobile devices (touch events)

---

## 12. DESIGN ASSETS REFERENCE

**Colors:**

- Lime Green: `#D4F542`
- White: `#FFFFFF`
- Black: `#000000`
- Red (accent): `#FF0000` (for "Red ball" if implemented)

**Typography Scale:**

- H1: 72px/96px (Desktop), 40px/48px (Mobile)
- Body: 16px/24px
- Button: 14px/16px

**Spacing:**

- Eye gap: 20px
- Button padding: 16px horizontal, 8px vertical
- Section padding: 24px (mobile), 48px (desktop)

---

## Usage Instructions for AI Agent

1. Create the file structure as outlined in Section 2
2. Implement TypeScript interfaces from Section 3 first
3. Build the Eye component with the math logic from Section 4.1
4. Style strictly according to hex codes and sizes in Sections 6 & 12
5. Ensure responsive behavior follows Section 7
6. Test eye tracking smoothness (should follow cursor with slight delay/easing)

**Critical Success Criteria:**

- Eyes must track cursor smoothly without lag
- Green blob must be exactly `#D4F542`
- Typography must use serif font for headline
- Floating buttons must have continuous bobbing animation
- Must be fully responsive on mobile devices

```

```
