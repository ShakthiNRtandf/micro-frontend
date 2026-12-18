
# Micro Frontend Application

A React-based micro frontend project using Vite and Module Federation.

The application is divided into three separate applications: Shell, Carts, and Products. Common components and utilities are maintained in a shared package.

## Project Structure

```text
micro-frontend/
├── apps/
│   ├── shell/
│   ├── carts/
│   └── products/
├── shared/
│   └── src/
│       ├── components/
│       ├── hooks/
│       ├── utils/
│       └── types/
├── package.json
└── README.md
```

## Applications

### Shell

The main application that handles navigation and loads the remote applications.

- Home: `/`
- Carts: `/carts`
- Products: `/products`

### Carts

Handles cart-related functionality.

### Products

Handles product-related functionality.

### Shared

Contains common components, hooks, utilities, and types used across the applications.

## Tech Stack

- React
- TypeScript
- Vite
- Module Federation
- React Router
- npm Workspaces

## Getting Started

Install dependencies:

```bash
npm install
```

Start all applications:

```bash
npm run dev:all
```

## Local Development URLs

| Application | URL |
|---|---|
| Shell | http://localhost:5000 |
| Carts | http://localhost:5001 |
| Products | http://localhost:5002 |

Open the Shell application to access the complete application:

http://localhost:5000

## Running Applications Individually

```bash
npm run dev:shell
npm run dev:carts
npm run dev:products
```

## Module Federation

Shell acts as the host application and loads the following remote applications:

| Remote | Exposed Module | Remote Entry |
|---|---|---|
| Carts | `./CartsApp` | `localhost:5001/remoteEntry.js` |
| Products | `./ProductsApp` | `localhost:5002/remoteEntry.js` |

React, React DOM, and React Router are shared between applications.

## Shared Package

Import common components from the shared package:

```tsx
import { Button } from '@company/shared';
```

This keeps reusable code in one place instead of maintaining duplicate components in each application.

## Development Guidelines

- Keep application-specific code inside its respective application.
- Keep common components inside `shared`.
- Maintain global navigation in Shell.
- Expose remote applications through Module Federation.
- Keep dependencies consistent across applications.
