# Stage 1: Build the application
FROM node:22.13.1 AS builder-stage

# Install pnpm globally via npm (avoiding corepack signature issues)
RUN npm install -g pnpm@10.28.1

# Set the working directory for building
WORKDIR /app-build

# Copy package.json and pnpm-lock.yaml
COPY package.json pnpm-lock.yaml ./

# Install all dependencies (including dev dependencies)
RUN pnpm install

# Copy the rest of the application code
COPY . .

# Build the application
RUN pnpm build

# Stage 2: Create a lightweight production image
FROM node:22.13.1-alpine

# Install pnpm globally via npm (avoiding corepack signature issues)
RUN npm install -g pnpm@10.28.1

# Set the working directory at root level for production
WORKDIR /

# Copy only package.json and pnpm-lock.yaml for production install
COPY package.json pnpm-lock.yaml ./

# Install only production dependencies
RUN pnpm install --prod

# Copy the built application and necessary files from the builder stage
COPY --from=builder-stage /app-build/.next ./.next
COPY --from=builder-stage /app-build/public ./public
COPY --from=builder-stage /app-build/src/next.config.ts ./next.config.ts
COPY --from=builder-stage /app-build/src/middleware.ts ./middleware.ts
COPY --from=builder-stage /app-build/.env.production .env.production

# Expose the desired port (8082)
EXPOSE 8082

# Set the command to use the `start` script from package.json
CMD ["pnpm", "start"]
