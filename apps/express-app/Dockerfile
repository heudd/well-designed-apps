# Build stage
FROM node:20-alpine AS build

# Enable pnpm
RUN corepack enable pnpm

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json pnpm-lock.yaml ./

# Install all dependencies (including dev dependencies for building)
RUN pnpm install

# Copy source code
COPY . .

# Build the application
RUN pnpm run build

# Production stage
FROM node:20-alpine AS production

# Enable pnpm
RUN corepack enable pnpm

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json pnpm-lock.yaml ./

# Install only production dependencies
RUN pnpm install --prod

# Copy built application and static files from build stage
COPY --from=build /app/dist ./dist
COPY --from=build /app/static ./static

# Expose port
EXPOSE 3000

# Start the application
CMD ["node", "dist/index.js"]
