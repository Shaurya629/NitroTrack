# Nitro Type Leaderboard - Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from competitive gaming dashboards (Valorant, League of Legends ranked systems) combined with modern racing aesthetics. The design emphasizes speed, competition, and real-time performance tracking with a dark, high-contrast gaming interface.

**Core Principles**:
- Speed & Motion: Visual elements suggest velocity and racing dynamics
- Competitive Edge: Rankings and stats are prominently displayed with gaming-inspired hierarchy
- Real-Time Feel: Animations and updates convey live data without being distracting
- Performance Focus: Data visualization prioritizes key metrics (WPM, races, accuracy)

---

## Core Design Elements

### A. Color Palette

**Dark Mode Primary** (Gaming aesthetic):
- Background Base: 220 15% 12% (deep navy-charcoal)
- Surface: 220 15% 18% (elevated panels)
- Primary Racing: 355 85% 55% (vibrant racing red - energetic, competitive)
- Accent Speed: 190 95% 45% (electric cyan - speed indicators, highlights)
- Success/Positive: 145 65% 50% (racing green)
- Text Primary: 0 0% 95%
- Text Secondary: 220 10% 65%

**Accent Colors**:
- Gold/Podium: 45 90% 55% (top performer highlights)
- Rank Indicators: Gradient from primary to accent for position-based coloring

### B. Typography

**Fonts**:
- Primary Display: 'Rajdhani' or 'Orbitron' (Google Fonts) - Bold, tech-racing aesthetic for headers, stats
- Body/Data: 'Inter' or 'DM Sans' (Google Fonts) - Clean readability for leaderboard entries
- Numbers/Stats: 'JetBrains Mono' (Google Fonts) - Monospace for aligned numerical data

**Hierarchy**:
- Page Title: text-5xl to text-6xl, font-bold, tracking-tight
- Section Headers: text-2xl to text-3xl, font-semibold
- Stats/Numbers: text-4xl to text-5xl, font-bold (featured metrics)
- Leaderboard Entries: text-base to text-lg
- Supporting Text: text-sm, text-secondary

### C. Layout System

**Spacing Primitives**: Consistent use of Tailwind units 4, 6, 8, 12 for rhythm
- Component padding: p-6 to p-8
- Section spacing: space-y-8 to space-y-12
- Grid gaps: gap-4 to gap-6
- Card margins: m-4

**Grid Structure**:
- Main Container: max-w-7xl mx-auto px-4
- Leaderboard: Single column stack with responsive grid for stat cards
- Stats Dashboard: 3-column grid (lg:grid-cols-3) for key metrics at top
- Mobile: Stack all columns (grid-cols-1)

### D. Component Library

**Hero Section**:
- Full-width gradient overlay (primary to accent, subtle)
- Large title "Team Leaderboard" with racing-style underline or accent bar
- Live status indicator: "Last Updated: [time]" with pulsing dot
- Quick action: "Add Racer" button (prominent, primary color)
- Background: Racing track texture or checkered pattern (subtle, 10% opacity)

**Stats Cards (Top Section)**:
- Three-column dashboard showing:
  - Total Team Races (with trend icon)
  - Average Team WPM (large, bold number)
  - Team Accuracy % (circular progress visual)
- Glass-morphism effect: backdrop-blur-sm, semi-transparent backgrounds
- Subtle border glow in accent color

**Leaderboard Table/List**:
- Rank badge: Circular with gradient (top 3 get gold/silver/bronze treatment)
- Racer row components:
  - Position number (large, bold)
  - Username (linked style, hover effect)
  - Speed (WPM) - primary metric, largest text
  - Total Races - secondary stat
  - Accuracy % - with progress bar visual
  - Last Active - relative timestamp
- Hover state: Subtle elevation (shadow-lg) and background shift
- Top performer highlight: Gradient border or glow effect
- Alternating row backgrounds for readability

**Add Racer Input**:
- Inline form or modal trigger
- Input field with racing-themed icon (flag, speedometer)
- Submit button with motion-safe hover scale
- Error/success states with color-coded feedback

**Refresh Controls**:
- Auto-refresh toggle with clear on/off states
- Manual refresh button with spinning icon feedback
- Timer display showing next auto-update

### E. Animations

**Minimal, Performance-Focused**:
- Data update: Subtle fade-in for new stats (duration-300)
- Rank change: Position numbers slide with ease-out
- Loading states: Skeleton screens with shimmer effect
- Button interactions: Scale on hover (scale-105) only where appropriate
- NO parallax, NO continuous animations, NO distracting motion

---

## Images

**Hero Background**: 
- Racing track from aerial view with motion blur effect suggesting speed
- OR: Abstract speed lines/light trails in dark background
- Implementation: Full-width, 40-50vh height, with gradient overlay (primary to transparent)
- Position: Top of page behind hero content

**Placement**: Use as atmospheric backdrop only, ensure text remains highly readable with overlay

---

## Key Features

**Leaderboard Sorting**:
- Interactive column headers to sort by WPM, Races, Accuracy
- Active sort indicator with directional arrow
- Smooth re-ordering transition

**Real-Time Updates**:
- Notification badge when new race data arrives
- Highlight changed values briefly (subtle pulse)
- Connection status indicator

**Responsive Behavior**:
- Desktop: Full table layout with all columns
- Tablet: Collapse less critical columns
- Mobile: Card-based stacked layout with swipe gestures for details

**Empty States**:
- Illustration or icon suggesting "Add your first racer"
- Clear CTA to get started
- Maintains racing theme even when empty