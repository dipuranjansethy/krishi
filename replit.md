# Krishi Mitra - Smart Farming Assistant

## Overview

Krishi Mitra is a comprehensive web application designed to support Indian farmers with technology-driven agricultural solutions. The platform provides real-time market data, weather information, soil testing services, insurance guidance, and an AI-powered chatbot assistant that communicates in local languages. Built as a full-stack application, it combines modern web technologies with farmer-centric features to improve farming decisions and market access.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development patterns
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Radix UI with shadcn/ui for accessible, customizable components
- **Styling**: Tailwind CSS with custom theming optimized for agricultural contexts
- **State Management**: TanStack Query for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for robust form processing
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with TypeScript for consistent type safety across the stack
- **Framework**: Express.js for RESTful API endpoints
- **Development Setup**: Custom Vite integration for seamless full-stack development
- **Data Layer**: In-memory storage with interface design supporting future database migration
- **API Design**: RESTful endpoints for mandi prices, weather data, soil testing, contact forms, and chat functionality

### Database Design
- **ORM**: Drizzle ORM configured for PostgreSQL with type-safe database operations
- **Schema**: Comprehensive schema including users, mandi prices, soil test bookings, contact messages, weather data, and chat messages
- **Migrations**: Drizzle Kit for database schema management and migrations
- **Data Validation**: Zod schemas for runtime type checking and API validation

### Key Features Implementation
- **Multilingual Chatbot**: OpenAI GPT-4o integration with Hindi and English support for agricultural queries
- **Real-time Mandi Prices**: Dynamic pricing data with filtering by crop, state, and mandi location
- **Weather Services**: OpenWeatherMap API integration with caching for location-based forecasts
- **Soil Testing Booking**: Complete booking system with form validation and status tracking
- **Insurance Information**: Premium calculator and scheme information display
- **Contact Management**: Structured contact form with message status tracking

### Authentication & Security
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **Data Validation**: Comprehensive input validation using Zod schemas
- **Error Handling**: Centralized error handling with proper HTTP status codes

## External Dependencies

### Core Infrastructure
- **Database**: PostgreSQL with Neon Database (@neondatabase/serverless) for serverless database connections
- **Session Storage**: PostgreSQL-backed session management for user state persistence

### AI & External APIs
- **Language Model**: OpenAI GPT-4o for intelligent agricultural assistance and multilingual support
- **Weather Data**: OpenWeatherMap API for current weather and forecast data
- **Maps Integration**: Google Fonts for enhanced typography and user experience

### Development & Deployment
- **Development Environment**: Replit-optimized with custom Vite plugins for hot reloading and error handling
- **Build Process**: ESBuild for server bundling and Vite for client optimization
- **Code Quality**: TypeScript strict mode for compile-time error prevention

### UI & Styling
- **Component Library**: Comprehensive Radix UI primitives for accessibility compliance
- **Icons**: Lucide React for consistent iconography
- **Animations**: CSS-based transitions and Tailwind utilities for smooth user interactions
- **Typography**: Custom font integration (Inter, DM Sans, Fira Code, Geist Mono) for improved readability

### Form & Data Management
- **Form Validation**: React Hook Form with Zod resolvers for type-safe form handling
- **Date Handling**: date-fns for internationalized date operations
- **HTTP Client**: TanStack Query with built-in caching and error handling for API interactions