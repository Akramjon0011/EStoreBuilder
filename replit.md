# E-commerce Platform

## Overview

This is a modern, full-stack e-commerce platform built with React, Express.js, and PostgreSQL. The application provides a premium online shopping experience with advanced features including AI-powered search, multi-language support, cart management, and administrative controls. The platform is designed to handle professional-grade e-commerce operations with a focus on user experience, performance, and scalability.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **State Management**: React Context for global state (Cart, Theme, Language)
- **Data Fetching**: TanStack Query (React Query) for server state management
- **Routing**: wouter for client-side routing
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ESM modules
- **Database ORM**: Drizzle ORM for type-safe database operations
- **API Design**: RESTful API with organized route handlers
- **File Structure**: Modular separation with shared schema definitions

### Authentication System
- **Provider**: Replit Auth integration with OpenID Connect
- **Session Management**: Express sessions with PostgreSQL session store
- **User Management**: Mandatory user operations for Replit Auth compatibility

### Database Design
- **Primary Database**: PostgreSQL with Neon serverless connection
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Key Tables**: Users, categories, products, cart items, wishlist items, orders
- **Session Storage**: Dedicated sessions table for authentication

### UI/UX Features
- **Theme System**: Dark/light mode toggle with persistent preferences
- **Internationalization**: Multi-language support (English, Uzbek, Russian)
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Component Library**: Comprehensive UI component system with consistent styling
- **Shopping Cart**: Persistent cart with real-time updates and quantity management

### Development Environment
- **Development Server**: Vite dev server with HMR and error overlay
- **Build Process**: Optimized production builds with ESBuild
- **Code Quality**: TypeScript strict mode with comprehensive type checking
- **File Organization**: Clear separation of client, server, and shared code

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Database URL**: Environment variable configuration for connection string

### Authentication Services
- **Replit Auth**: OpenID Connect authentication provider
- **Session Storage**: PostgreSQL-based session persistence with connect-pg-simple

### Frontend Libraries
- **UI Components**: Radix UI primitives for accessible components
- **Styling**: Tailwind CSS with autoprefixer and PostCSS
- **Icons**: Lucide React for consistent iconography
- **Date Handling**: date-fns for date manipulation
- **Validation**: Zod for runtime type validation and schema definitions

### Development Tools
- **Build Tool**: Vite with React plugin and runtime error modal
- **Code Bundling**: ESBuild for server-side bundling
- **Development Utilities**: tsx for TypeScript execution, Replit-specific plugins
- **Font Loading**: Google Fonts integration with multiple font families

### Payment Integration
- **Planned**: Multiple payment providers (Click, Payme, Uzcard, Stripe, PayPal)
- **Implementation**: Payment processing functionality to be integrated

### Image and Media
- **Image Hosting**: Unsplash integration for placeholder images
- **File Storage**: Static file serving through Express