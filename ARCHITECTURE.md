# Architecture & Design System

## 3D Domain-Free Structure

This dashboard uses a 3-layer, domain-agnostic architecture:

```
┌────────────────────────────────────────────────────────────┐
│                                                            │
│                    LAYER 1: PAGES (Content)               │
│                                                            │
│  Dashboard    Aggregators    FlDoc    Advanced    Infra   │
│     page.tsx    page.tsx    page.tsx  page.tsx   page.tsx │
│                                                            │
└────────────────────────────────────────────────────────────┘
                          │
                    ┌─────────────┐
                    │   Using     │
                    └─────────────┘
                          │
┌────────────────────────────────────────────────────────────┐
│                                                            │
│              LAYER 2: COMPONENTS (Building Blocks)         │
│                                                            │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐ │
│  │  Card    │  │ Section  │  │  Grid    │  │ Sidebar  │ │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘ │
│                                                            │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐               │
│  │  Header  │  │  Layout  │  │Protected │               │
│  │          │  │          │  │  Route   │               │
│  └──────────┘  └──────────┘  └──────────┘               │
│                                                            │
└────────────────────────────────────────────────────────────┘
                          │
                    ┌─────────────┐
                    │   Using     │
                    └─────────────┘
                          │
┌────────────────────────────────────────────────────────────┐
│                                                            │
│              LAYER 3: UTILITIES (Core Logic)              │
│                                                            │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐              │
│  │   Auth   │  │Constants │  │  Types   │              │
│  │  Utils   │  │  & Data  │  │          │              │
│  └──────────┘  └──────────┘  └──────────┘              │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

## Design Principles

### 1. Minimalism
- Only 8-10 components for entire app
- No bloat, no unnecessary abstractions
- Every component has a single purpose

### 2. Domain-Free
- Component names don't reference business logic
- Content is completely separable from UI
- Easy to rebrand or adapt to different industries

### 3. Type Safety
- Full TypeScript coverage
- Interfaces for all data structures
- Compiler catches errors at build time

### 4. Responsive Design
- Mobile-first approach
- Tailwind breakpoints for all layouts
- Touch-friendly interface

### 5. Authentication-First
- Protected routes by default
- Auth context provided globally
- Easy to integrate with any backend

## Component Hierarchy

```
App (Root Layout)
├── AuthClientProvider (Auth Context)
│   ├── Auth Page (Unprotected)
│   │   └── Login Form
│   │
│   └── Dashboard Group (Protected)
│       ├── Layout
│       │   ├── Sidebar
│       │   │   └── Navigation Links
│       │   └── Header
│       │       └── User Info
│       │
│       └── Pages
│           ├── Dashboard Page
│           │   └── Card + Section + Grid
│           ├── Aggregators Page
│           │   └── Timeline of Cards
│           ├── What is FL Page
│           │   └── Grid + Cards
│           ├── Advanced Page
│           │   └── Section + Cards with Icons
│           └── Infrastructure Page
│               └── Complex Cards with Tables
```

## Data Flow

### Authentication

```
User Input (email, password)
    ↓
handleLogin() function
    ↓
setAuthToken() / setAuthUser()
    ↓
localStorage update
    ↓
AuthClientProvider detects change
    ↓
useAuth() hook provides new state
    ↓
ProtectedRoute allows access
    ↓
Dashboard renders with user info
```

### Page Navigation

```
Sidebar Link Click
    ↓
useRouter().push(href)
    ↓
Next.js routing
    ↓
Page component renders
    ↓
usePathname() highlights current link
    ↓
Content displays with animation
```

### Responsive Behavior

```
Screen Size Detected
    ↓
Tailwind breakpoint applies
    ↓
Sidebar transforms (mobile: hidden, desktop: visible)
    ↓
Grid columns adjust (1, 2, 3, or 4)
    ↓
Text size scales
    ↓
Smooth transition
```

## Styling System

### Color Palette

| Token | Usage | Light Value | Notes |
|-------|-------|-------------|-------|
| `bg-primary` | Main background | #0f172a (slate-950) | Darkest base |
| `bg-secondary` | Cards background | #1e293b (slate-900) | Cards, sidebars |
| `bg-tertiary` | Borders, subtle | #334155 (slate-700) | Dividers |
| `text-primary` | Main text | #f1f5f9 (slate-100) | Headers, labels |
| `text-secondary` | Dim text | #cbd5e1 (slate-300) | Descriptions |
| `accent-primary` | Primary action | #3b82f6 (blue-500) | Links, highlights |
| `accent-secondary` | Hover, alternate | #8b5cf6 (violet-500) | Transitions |

### Spacing Scale

```
gap-small  = 1rem (4 × 4px)
gap-medium = 1.5rem (6 × 4px)
gap-large  = 2rem (8 × 4px)

padding:
p-4 = 1rem (default cards)
p-6 = 1.5rem (sections)
p-8 = 2rem (pages)
```

### Typography

```
h1 (title)       = text-3xl, bold, text-primary
h2 (section)     = text-3xl, bold, text-primary
h3 (subsection)  = text-lg, semibold, text-primary
p (body)         = base, text-secondary
small (caption)  = text-sm, text-secondary
```

## Reusable Components Guide

### Card Component
Used for content containers with border and background.

```tsx
<Card title="My Card">
  Content goes here
</Card>
```

### Section Component
Used for page sections with heading and subtitle.

```tsx
<Section title="Main Heading" subtitle="Optional subtitle">
  Content goes here
</Section>
```

### Grid Component
Used for responsive multi-column layouts.

```tsx
<Grid cols={2} gap="medium">
  <Card>Item 1</Card>
  <Card>Item 2</Card>
</Grid>
```

### Sidebar Component
Automatically imports navigation from constants.

```tsx
<Sidebar />
// Uses NAVIGATION_LINKS from lib/constants.ts
```

## Customization Points

### Add New Color
Edit `tailwind.config.ts`:
```typescript
colors: {
  yourcolor: '#hexvalue'
}
```

### Add New Route
1. Create `src/app/(dashboard)/yourroute/page.tsx`
2. Add to `NAVIGATION_LINKS` in `src/lib/constants.ts`
3. Component automatically available in sidebar

### Change Auth Logic
Edit `src/lib/auth.ts` - all auth functions centralized here

### Modify Layout
Edit `src/app/(dashboard)/layout.tsx` - controls sidebar + header

## Performance Optimizations

- **Static Generation**: All pages pre-rendered at build time
- **Code Splitting**: Each route is a separate chunk
- **Image Optimization**: Next.js Image component ready
- **Lazy Loading**: Components load on demand
- **CSS Optimization**: Tailwind purges unused styles

## Browser Compatibility

| Browser | Desktop | Mobile | Notes |
|---------|---------|--------|-------|
| Chrome  | ✓ Latest| ✓ Latest | Primary target |
| Firefox | ✓ Latest| ✓ Latest | Full support |
| Safari  | ✓ Latest| ✓ Latest | Full support |
| Edge    | ✓ Latest| N/A | Full support |
| IE 11   | ✗ | ✗ | ES6+ required |

## Testing Considerations

### Unit Tests
- Utility functions in `lib/` (auth, types)
- Components in isolation

### Integration Tests
- Protected routes with mock auth
- Page navigation flows

### E2E Tests
- Full login flow
- Route navigation
- Responsive layouts

## Deployment Checklist

- [ ] Replace mock auth with real API
- [ ] Update colors/branding
- [ ] Test all pages
- [ ] Check mobile responsiveness
- [ ] Build and test production bundle
- [ ] Set up environment variables
- [ ] Deploy to Vercel/server
- [ ] Add analytics/monitoring

---

**This architecture scales from 5 pages to 50+ with zero additional complexity.**
