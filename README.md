# Admin Dashboard - Federated Learning Control Center

A minimalist, domain-free Next.js admin dashboard for managing federated learning infrastructure across multi-cloud environments.

## Features

- **Authentication**: Built-in demo login with token/session storage
- **Static Content**: Optimized for fast delivery of educational content
- **Domain-Free Architecture**: Reusable components, domain-agnostic language
- **Responsive Design**: Mobile-first with Tailwind CSS
- **Multi-page Navigation**: 5 main routes with dedicated content

## Pages

- **Dashboard** (`/`): Overview with stats and performance charts
- **Aggregators** (`/aggregators`): Timeline of 10 FL aggregation algorithms
- **What is FL?** (`/what-is-fl`): Educational content on Federated Learning
- **Advanced Aggregation** (`/advanced-aggregation`): Deep dive into Krum + FOLA + FedDF
- **Infrastructure** (`/infrastructure`): Terraform, multi-cloud, monetization

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

Open [http://localhost:3000/auth](http://localhost:3000/auth) to access the login page.

## Demo Login

Use any email/password combination to test authentication. The app stores auth state in localStorage.

## Project Structure

```
src/
├── app/                          # App Router pages
│   ├── auth/                    # Authentication page
│   └── (dashboard)/             # Protected routes
│       ├── layout.tsx           # Dashboard layout with sidebar
│       ├── page.tsx             # Home page
│       ├── aggregators/
│       ├── what-is-fl/
│       ├── advanced-aggregation/
│       └── infrastructure/
├── components/
│   ├── layout/                  # Sidebar, Header
│   ├── common/                  # Card, Section components
│   └── auth/                    # AuthClientProvider, ProtectedRoute
├── lib/
│   ├── auth.ts                  # Auth utilities
│   ├── constants.ts             # App constants
│   └── types.ts                 # TypeScript types
└── styles/
    └── globals.css              # Global Tailwind styles
```

## Architecture

### 3D Component Structure (Domain-Free)

**Layer 1: Pages** - Content containers
**Layer 2: Components** - Reusable UI building blocks  
**Layer 3: Utilities** - Auth, constants, types

### Authentication Flow

1. User lands on `/auth`
2. Submits email/password
3. Mock backend validates (replace with real API)
4. Token + user stored in localStorage
5. AuthClientProvider allows access to protected routes
6. ProtectedRoute wrapper guards all dashboard pages

### Styling

- **Tailwind CSS**: Utility-first styling
- **Custom Colors**: `bg-primary`, `text-primary`, `accent-primary`
- **Responsive**: Mobile-first breakpoints
- **Animations**: Fade-in, slide-in via Tailwind keyframes

## Customization

### Add New Page

1. Create folder in `src/app/(dashboard)/your-route/`
2. Add `page.tsx` with content
3. Import `Section` and `Card` components
4. Update navigation in `src/lib/constants.ts`

### Update Colors

Edit `tailwind.config.ts` `theme.extend.colors` section.

### Replace Mock Auth

Update `src/app/auth/page.tsx` and `src/lib/auth.ts` to call your real API endpoint.

## Dependencies

- **Next.js 14**: React framework with App Router
- **React 18**: UI library
- **Tailwind CSS**: Styling
- **Lucide React**: Icons
- **Recharts**: Data visualization
- **Framer Motion**: Animations (optional, can extend)

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Performance

- **Zero API calls** on initial load (static content)
- **Auth only** requires one API call at login
- **Fast refresh** with Next.js dev server
- **Production build**: Optimized bundles, image lazy-loading

## Notes

- All content is **static** except auth flow
- Components are **minimalist** with zero external dependencies beyond listed
- Design is **domain-free** - easily adaptable to different industries
- Perfect for **educational dashboards** and **static documentation sites**

## Future Enhancements

- Add real-time data with WebSockets
- Integrate API calls for dynamic content
- Add charts with live metrics
- User profile customization
- Dark/light theme toggle

## License

MIT

---

**Built as a proof-of-concept for federated learning administration.**
