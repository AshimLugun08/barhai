# Bargahi - Student Travel Pass Platform

## Overview

Bargahi is a digital platform that provides concessional travel passes to students in India. The system connects students with bus operators through a QR-based pass system. Students purchase discounted passes, conductors scan QR codes during travel, and bus owners receive weekly settlements through an escrow payment system (90% payout to owners, 10% commission to Bargahi).

The platform currently operates as a pilot in Satna, Nagod, and surrounding routes in Madhya Pradesh.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight alternative to React Router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style)
- **Animations**: Framer Motion for page transitions and UI animations
- **Forms**: React Hook Form with Zod validation
- **Build Tool**: Vite with custom plugins for Replit integration

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript with ESM modules
- **API Pattern**: RESTful endpoints defined in shared/routes.ts with Zod schemas for validation
- **Session Management**: express-session with connect-pg-simple for PostgreSQL session storage
- **Build**: esbuild for server bundling, Vite for client

### Data Storage
- **Database**: PostgreSQL via Drizzle ORM
- **Schema Location**: shared/schema.ts (shared between frontend and backend)
- **Migrations**: Drizzle Kit with migrations output to /migrations folder
- **Tables**: users (authentication), busRegistrations (operator applications), contactMessages (support inquiries)

### Authentication
- **User Roles**: admin, bus_owner, student
- **Bus Owner Login**: Mobile number + OTP verification
- **Admin Login**: Email + password
- **Session Storage**: PostgreSQL-backed sessions

### Monorepo Structure
```
client/          # React frontend
  src/
    components/  # UI components including shadcn/ui
    pages/       # Route pages
    hooks/       # Custom React hooks
    lib/         # Utilities
server/          # Express backend
  routes.ts      # API route handlers
  storage.ts     # Database access layer
  db.ts          # Database connection
shared/          # Shared code between frontend/backend
  schema.ts      # Drizzle schema definitions
  routes.ts      # API route definitions with Zod schemas
```

### Key Design Decisions

1. **Shared Schema Pattern**: Database schemas and API contracts are defined in the shared folder, enabling type-safe communication between frontend and backend.

2. **Component-First UI**: Using shadcn/ui provides a complete design system with accessible, customizable components built on Radix UI primitives.

3. **Path Aliases**: TypeScript path aliases (`@/` for client, `@shared/` for shared code) simplify imports across the codebase.

4. **Bilingual Support**: FAQ content is provided in Hindi (Devanagari script) to serve the target user base in rural Madhya Pradesh.

## External Dependencies

### Database
- **PostgreSQL**: Primary database (requires DATABASE_URL environment variable)
- **Drizzle ORM**: Type-safe database queries and schema management

### UI Component Libraries
- **Radix UI**: Complete primitive library for accessible components
- **shadcn/ui**: Pre-styled component collection
- **Lucide React**: Icon library

### Form & Validation
- **Zod**: Schema validation for API requests and forms
- **React Hook Form**: Form state management
- **drizzle-zod**: Generates Zod schemas from Drizzle table definitions

### Session & Auth
- **express-session**: Server-side session management
- **connect-pg-simple**: PostgreSQL session store

### Build & Development
- **Vite**: Frontend build tool with HMR
- **esbuild**: Server bundling for production
- **tsx**: TypeScript execution for development

### Environment Variables Required
- `DATABASE_URL`: PostgreSQL connection string
- `SESSION_SECRET`: Secret for session encryption (optional, has default)