# System Architecture

This document describes the technical architecture of the AI-powered English materials platform, including its major components, services, data flow, and technology stack.

The goal is to provide a high-level understanding of how the system is structured and how different modules interact.

## Architectural Overview

Client-server web application composed of:

- React Frontend
- Laravel API
- MySQL Database
- AI Services
- Template Processing Engine
- Services: PDF Export, File Storage, 0Auth
- Queue Processing Systen

Laravel API
 │
 ├── MySQL Database
 ├── AI Generation Service 
 ├── Template Engine 
 ├── PDF Export Service 
 └── Queue Workers

## Tech Stack

### Frontend

- React
- TypeScript
- Tailwind CSS
- React Query
- React Router

### Backend

- Laravel
- PHP
- MySQL Database

## Core Services

### Authentication

Handles user registration, login, password recovery, session management, and role-based access control.

### Template Management

Manages template uploads, validation, metadata, versioning, and publication workflows.

### AI Generation

Generates educational content by constructing prompts, communicating with AI providers, validating outputs, and normalizing results.

### Template Engine 

Processes PPTX templates by detecting placeholders, mapping content, and generating completed slides.

### Workhseet Generation

Orchestrates the end-to-end worksheet creation process from AI content generation to final file production.

### PDF Export

Converts generated PPTX files into print-ready PDF documents for download.

## Scalability Considerations

**The architecture should support:**

- Thousands of users
- Concurrent worksheet generation
- Multiple AI providers
- Growing template marketplace

**Scalability strategies:**

- Queue workers
- Object storage
- Caching
- Horizontal API scaling