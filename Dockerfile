# scalix-managed: true

# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

COPY package.json pnpm-lock.yaml ./ 
RUN npm install -g pnpm 
RUN pnpm install --frozen-lockfile

COPY . .

RUN pnpm run build

# Production stage
FROM node:20-alpine AS production

ENV NODE_ENV=production

WORKDIR /app

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY package.json ./ 

# Serve static files from dist folder
# This assumes your Vite app is configured to output static files to 'dist'
# If your app has a specific server entry point, adjust accordingly.
# For a static site, you might use a simple web server like http-server.

# Install http-server for serving static files
RUN npm install -g http-server

EXPOSE 8080

# Command to run the application
# The PORT environment variable is automatically set by Cloud Run.
# http-server will serve files from the ./dist directory.
CMD ["sh", "-c", "http-server ./dist -p ${PORT:-8080} --host 0.0.0.0"]
