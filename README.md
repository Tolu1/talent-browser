# Track 1: Frontend Development

## Overview

A talent browsing page built with Next.js, featuring filtering, sorting, and application form functionality.

## Features

- **Talent Listing**: Display all talents with key information
- **Skill Filtering**: Filter by specific skills or view all
- **Experience Sorting**: Sort by experience (ascending/descending)
- **Application Form**: Modal form with validation for talent applications
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **React Hook Form + Zod** for form validation
- **Vitest + React Testing Library** for testing

## Getting Started

```bash
npm install
npm run dev
```

## Testing

```bash
npm test
```

## Key Components

- `TalentList`: Main component handling filtering, sorting, and display
- `TalentCard`: Individual talent display component
- `ApplicationForm`: Modal form for talent applications
