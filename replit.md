# Arun Ananda Kadam Portfolio

## Overview

This is a professional portfolio website for Arun Ananda Kadam, a veteran actor, comedian, and theatre/film artist based in Mumbai, India. The application showcases his 35+ years of work across Marathi and Hindi cinema, television serials, theatre productions, web series, and advertisements. The site includes a home page with hero, about, portfolio, and contact sections, a photo gallery page, and a page dedicated to the Vaishali Foundation (NGO work).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with CSS variables for theming (dark cinematic theme with gold accents)
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Animations**: Framer Motion for smooth scroll and entry animations
- **State Management**: TanStack React Query for server state management
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript compiled with tsx for development
- **API Design**: RESTful endpoints defined in shared/routes.ts with Zod schemas for validation
- **Build System**: Vite for frontend bundling, esbuild for server bundling

### Data Storage
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM with drizzle-zod for schema-to-validation integration
- **Schema Location**: shared/schema.ts contains table definitions (projects, inquiries)
- **Migrations**: Managed via drizzle-kit with `db:push` command

### Project Structure
- `client/` - React frontend application
- `server/` - Express backend with routes and database access
- `shared/` - Shared types, schemas, and API route definitions
- `attached_assets/` - Static images and assets for the portfolio

### Key Design Patterns
- **Shared Schema**: Database schemas in shared/schema.ts are used by both frontend (for type safety) and backend (for database operations)
- **API Contract**: Routes defined in shared/routes.ts with Zod schemas ensure type-safe API calls
- **Component-Based UI**: Reusable UI components in client/src/components/ui/
- **Custom Hooks**: Data fetching logic abstracted into hooks (use-projects.ts, use-inquiries.ts)

## External Dependencies

### Database
- PostgreSQL database connection via `DATABASE_URL` environment variable
- Drizzle ORM for type-safe database queries
- connect-pg-simple for session storage (available but not currently used)

### Frontend Libraries
- @tanstack/react-query for data fetching and caching
- Radix UI primitives for accessible UI components
- Framer Motion for animations
- React Hook Form + Zod for form handling

### Development Tools
- Vite with HMR for development
- Replit-specific plugins (runtime-error-modal, cartographer, dev-banner)
- TypeScript with strict mode enabled