# Module Federation Demo - Dashboard & Reports

This demo showcases Next.js Module Federation using two applications:
- **Dashboard** (port 3000): Consumer application
- **Reports** (port 3001): Remote application that exposes components

## Project Structure

```
Dashboard-demo/
├── dashboard/          # Consumer app (imports remote components)
└── reports/           # Remote app (exposes components)
```

## Features

- Next.js 16 with App Router
- TypeScript
- Tailwind CSS
- Module Federation for micro-frontends
- Dynamic component loading

## Setup & Running

### 1. Start the Reports App (Port 3001)

The reports app must be running first as it exposes the remote components.

```bash
cd reports
npm run dev
```

Access at: http://localhost:3001

### 2. Start the Dashboard App (Port 3000)

```bash
cd dashboard
npm run dev
```

Access at: http://localhost:3000

## How It Works

1. **Reports App** exposes two components via Module Federation:
   - `SalesReport` - Displays sales metrics
   - `AnalyticsReport` - Displays analytics data

2. **Dashboard App** dynamically imports these components from the reports app at runtime

3. Module Federation configuration:
   - Reports app exposes components in `next.config.ts`
   - Dashboard app consumes them using dynamic imports
   - Components are loaded from `http://localhost:3001`

## Components

### Reports App Components

- **SalesReport**: Blue-themed sales metrics component
- **AnalyticsReport**: Green-themed analytics component

### Dashboard App

- Integrates both remote components from the reports app
- Uses dynamic imports with loading states
- Custom styling with purple/blue gradient

## Notes

- Both apps must be running for Module Federation to work
- The reports app (remote) must start before the dashboard app (host)
- Components are loaded at runtime, not bundled together
- TypeScript declarations are provided for remote modules

## Technologies

- Next.js 16.0.3
- React 19
- TypeScript
- Tailwind CSS
- @module-federation/nextjs-mf
- Webpack 5
