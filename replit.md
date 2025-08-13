# PayTrack - Personal Finance Management App

## Overview

PayTrack is a full-stack personal finance management application built with React and Express. It allows users to track their transactions, categorize spending, and view analytics through interactive charts. The app features a modern, mobile-first design with a complete payment flow from amount entry through category selection.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Framework**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **Forms**: React Hook Form with Zod validation
- **Charts**: Chart.js for data visualization

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **API Design**: RESTful JSON APIs with structured error handling
- **Validation**: Zod schemas for request/response validation
- **Storage**: In-memory storage with interface for future database integration
- **Development Server**: Vite integration for hot module replacement

### Data Storage Solutions
- **Current**: In-memory Map-based storage (`MemStorage` class)
- **Configured**: Drizzle ORM with PostgreSQL schema ready for production
- **Database**: Neon serverless PostgreSQL (configured but not yet implemented)
- **Schema**: Transactions table with id, amount, category, note, location, and timestamp fields

### Authentication and Authorization
- **Current State**: No authentication implemented
- **Session Management**: Connect-pg-simple configured for PostgreSQL session storage
- **Future Ready**: Session middleware and database session store prepared

### Transaction Management
- **Data Flow**: Client form → location detection → validation → API endpoint → storage layer → response
- **Categories**: 13 comprehensive day-to-day categories (Groceries, Food & Dining, Transportation, Shopping, Bills & Utilities, Healthcare, Entertainment, Education, Travel, Fuel, ATM/Bank, Lending/EMI, Others) with emoji icons
- **Validation**: Amount, category, and location required; optional notes
- **Location**: Automatic geolocation detection with reverse geocoding, mandatory for all transactions
- **Currency**: Indian Rupee formatting with proper localization
- **Balance**: Dynamic balance calculation (₹25,000 starting balance minus total spent)

### UI/UX Architecture
- **Design System**: Consistent theming with CSS custom properties
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Component Strategy**: Reusable UI components with variant-based styling
- **Navigation**: Simple navbar with active state indication
- **User Flow**: Home → Payment Entry → Category Selection → Confirmation

### Development Architecture
- **Build System**: Vite for frontend, esbuild for backend production builds
- **Development**: Hot reloading with proxy setup for API calls
- **Type Safety**: Shared TypeScript types between frontend and backend
- **Code Organization**: Monorepo structure with client, server, and shared directories

## External Dependencies

### Core Framework Dependencies
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight React routing
- **react-hook-form**: Form state management and validation
- **@hookform/resolvers**: Zod integration for form validation

### UI and Styling
- **@radix-ui/***: Unstyled, accessible UI primitives (20+ components)
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **clsx**: Conditional CSS class utility

### Data and Validation
- **zod**: TypeScript-first schema validation
- **drizzle-orm**: Type-safe SQL ORM
- **drizzle-zod**: Schema to Zod validation generator
- **@neondatabase/serverless**: Neon PostgreSQL serverless driver

### Charts and Visualization
- **chart.js**: Canvas-based charts for analytics
- **date-fns**: Date manipulation and formatting

### Development Tools
- **tsx**: TypeScript execution for development
- **vite**: Frontend build tool and dev server
- **esbuild**: Fast JavaScript bundler for production
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay

### Session and Storage
- **connect-pg-simple**: PostgreSQL session store for Express
- **express-session**: Session middleware (configured but not active)

### Utilities
- **nanoid**: URL-safe unique ID generation
- **cmdk**: Command palette component
- **tailwind-merge**: Tailwind class conflict resolution