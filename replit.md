# Overview

This is an e-commerce web application called "Graphmeg" that allows users to browse and purchase products online. The application features a modern, minimalist design with product catalog management, flash sales functionality, and an admin panel for content management. It's built as a full-stack application with a React frontend and Express.js backend, using PostgreSQL for data persistence and supporting file uploads to cloud storage.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **Build Tool**: Vite for development and production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API endpoints for products, flash sales, and settings
- **Development Setup**: Integrated Vite middleware for hot reloading in development
- **Storage Layer**: Abstracted storage interface with in-memory implementation for development

## Data Layer
- **Database**: PostgreSQL configured via Neon Database
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema**: Centralized schema definitions in shared directory
- **Migrations**: Drizzle Kit for database schema management
- **Validation**: Zod schemas derived from Drizzle table definitions

## Project Structure
- **Monorepo Layout**: Client and server code in separate directories with shared schema
- **Path Aliases**: TypeScript path mapping for clean imports (@/, @shared/, @assets/)
- **Build Strategy**: Separate builds for client (Vite) and server (esbuild)

## Authentication & Security
- **Admin Access**: Simple password-based authentication for admin panel
- **CORS**: Configured for cross-origin requests during development
- **Input Validation**: Server-side validation using Zod schemas

## File Upload System
- **Cloud Storage**: Google Cloud Storage integration via @google-cloud/storage
- **Upload Library**: Uppy.js for file upload interface with AWS S3 compatibility
- **Image Handling**: Support for multiple product images with array storage

## Development Experience
- **Hot Reloading**: Vite dev server integration with Express backend
- **Error Handling**: Runtime error overlay for development debugging
- **Logging**: Request/response logging middleware for API monitoring
- **TypeScript**: Strict type checking across the entire codebase

# External Dependencies

## Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Router alternative (Wouter)
- **Backend Framework**: Express.js with TypeScript support
- **Build Tools**: Vite, esbuild, TypeScript compiler

## Database & ORM
- **Database**: Neon Database (PostgreSQL)
- **ORM**: Drizzle ORM with PostgreSQL adapter
- **Migrations**: Drizzle Kit for schema management

## UI & Styling
- **Component Library**: Radix UI primitives with Shadcn/ui wrapper components
- **Styling**: Tailwind CSS with PostCSS and Autoprefixer
- **Icons**: Lucide React icon library

## State Management & Data Fetching
- **Server State**: TanStack Query (React Query) for caching and synchronization
- **Form Handling**: React Hook Form with Hookform Resolvers
- **Validation**: Zod for runtime type validation

## File Upload & Storage
- **Cloud Storage**: Google Cloud Storage
- **Upload Interface**: Uppy.js ecosystem (core, dashboard, drag-drop, file-input, progress-bar, AWS S3 adapter)

## Development & Tooling
- **Runtime**: Node.js with ES modules
- **Package Management**: npm with lock file
- **Code Quality**: TypeScript strict mode, ESLint configuration implied
- **Development Server**: Vite with Express middleware integration

## Third-party Integrations
- **WhatsApp**: Direct messaging integration for customer contact
- **Shopee**: External marketplace linking for products
- **Replit**: Development environment integration and deployment tools