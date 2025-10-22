# Express TypeScript Application

A simple Express.js server built with TypeScript that serves both API endpoints and static HTML files.

## 📋 Prerequisites

- Node.js 20+ 
- pnpm (package manager)

## 🚀 Quick Start

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Development Mode
```bash
# Start with hot reload
pnpm run dev
```

### 3. Production Build & Run
```bash
# Build the application
pnpm run build

# Start the production server
pnpm run start:prod
```

### 4. Alternative Scripts
```bash
# Build and start in one command
pnpm run serve

# Traditional build and start
pnpm run build:start
```

## 📁 Project Structure

```
src/
├── index.ts        # Main Express server
└── start.ts        # Production starter script
static/
└── index.html      # Static HTML file
dist/               # Built JavaScript files (after build)
```

## 🌐 Available Endpoints

- **API**: `http://localhost:3000/` - Returns JSON response
- **HTML Page**: `http://localhost:3000/some-route` - Serves static HTML
- **Static Files**: `http://localhost:3000/static/*` - Static file serving

## 🐳 Docker

### Build and Run with Docker
```bash
# Build the Docker image
docker build -t express-app .

# Run the container
docker run -p 3000:3000 express-app
```

## 📜 Available Scripts

| Script | Description |
|--------|-------------|
| `pnpm run dev` | Start development server with hot reload |
| `pnpm run start` | Start development server (no hot reload) |
| `pnpm run build` | Build TypeScript to JavaScript |
| `pnpm run build:start` | Build and start with Node.js |
| `pnpm run start:prod` | Start using the production starter script |
| `pnpm run serve` | Build and start with production script |

## 🔧 Environment Variables

- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment mode (development/production)

## 📝 Development Notes

- Uses `tsx` for TypeScript execution in development
- Static files are served from the `static/` directory
- Built files are output to the `dist/` directory
- The starter script (`start.ts`) uses Node.js spawn for process management

## 🏗️ Architecture

- **Express.js**: Web framework
- **TypeScript**: Type-safe JavaScript
- **pnpm**: Fast, disk space efficient package manager
- **Docker**: Containerization with multi-stage builds
