# Marketplace Graphic Designer Portfolio

## Overview

This is a premium portfolio website for a graphic designer specializing in marketplace product design (Wildberries, Ozon). The application showcases design services including product cards, infographics, video content, and rich content for e-commerce platforms. Built as a full-stack TypeScript application with React frontend and Express backend.

## Recent Changes (February 2026)

- Created full landing page with all sections (Hero, Services, Portfolio, Process, Advantages, Testimonials, Pricing, Contact, Footer)
- Implemented gradient animated backgrounds with purple/pink/blue color scheme
- Added Framer Motion animations for scroll-triggered effects and hover interactions
- Generated 6 product card images for portfolio showcase
- Created contact form with backend API endpoint for submissions
- Applied professional Russian copy throughout the site
- Configured custom design tokens for the brand (purple/pink gradient theme)

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Animations**: Framer Motion for page transitions and scroll animations
- **Build Tool**: Vite with hot module replacement

### Backend Architecture
- **Framework**: Express 5 with TypeScript
- **Runtime**: Node.js with tsx for TypeScript execution
- **API Pattern**: RESTful endpoints under `/api` prefix
- **Request Handling**: JSON body parsing with raw body preservation for webhooks

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` (shared between client and server)
- **Migrations**: Drizzle Kit for schema push (`db:push` command)
- **Current Storage**: In-memory storage implementation (`MemStorage`) with interface ready for database swap

### Project Structure
```
├── client/           # React frontend application
│   ├── src/
│   │   ├── components/ui/  # shadcn/ui components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── lib/           # Utilities and query client
│   │   └── pages/         # Page components
├── server/           # Express backend
│   ├── routes.ts     # API route definitions
│   ├── storage.ts    # Data storage interface
│   └── vite.ts       # Vite dev server integration
├── shared/           # Shared code between client/server
│   └── schema.ts     # Drizzle schema and Zod validation
└── migrations/       # Database migrations
```

### Build System
- **Development**: Vite dev server proxied through Express
- **Production**: esbuild bundles server, Vite builds client to `dist/`
- **Output**: Server bundle at `dist/index.cjs`, client at `dist/public/`

## External Dependencies

### Database
- **PostgreSQL**: Required via `DATABASE_URL` environment variable
- **connect-pg-simple**: Session storage for PostgreSQL (available but not currently used)

### UI Framework
- **Radix UI**: Full suite of accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework with custom theme configuration
- **Lucide React**: Icon library
- **react-icons**: Additional icons (includes Wildberries icon)

### Form & Validation
- **Zod**: Schema validation for API requests
- **drizzle-zod**: Auto-generates Zod schemas from Drizzle tables
- **react-hook-form**: Form state management with `@hookform/resolvers`

### Animation & Interaction
- **Framer Motion**: Animation library for React
- **Embla Carousel**: Carousel component
- **Vaul**: Drawer component
- **cmdk**: Command palette component

### Development Tools
- **Replit plugins**: Runtime error overlay, cartographer, dev banner
- **TypeScript**: Strict mode enabled with path aliases