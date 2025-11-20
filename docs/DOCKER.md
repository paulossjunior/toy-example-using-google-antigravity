# Docker and Makefile Guide

This guide explains how to use Docker and Makefile to run the Edite Front application.

## Prerequisites

- Docker 20.10+
- Docker Compose 2.0+
- Make (optional, but recommended)

## Quick Start

### Using Makefile (Recommended)

```bash
# Show all available commands
make help

# Initial setup
make setup

# Start development server
make docker-dev

# Start production server
make docker-prod
```

### Using Docker Compose Directly

```bash
# Development
docker-compose up dev

# Production
docker-compose up -d prod

# Tests
docker-compose run --rm test
```

---

## Available Make Commands

### Development

```bash
make dev                # Start local dev server (no Docker)
make docker-dev         # Start dev server in Docker
make docker-dev-build   # Rebuild and start dev server
```

### Production

```bash
make build              # Build for production (local)
make docker-prod        # Start production server in Docker
make docker-prod-build  # Rebuild and start production server
```

### Testing

```bash
make test               # Run tests locally
make test-ui            # Run tests with UI
make test-coverage      # Generate coverage report
make docker-test        # Run tests in Docker
```

### Docker Management

```bash
make docker-logs        # View container logs
make docker-stop        # Stop all containers
make docker-clean       # Remove containers, images, volumes
make docker-shell       # Open shell in dev container
```

### Code Quality

```bash
make lint               # Lint code
make type-check         # TypeScript type checking
make ci                 # Run all CI checks
```

### Deployment

```bash
make deploy-netlify     # Deploy to Netlify
make deploy-vercel      # Deploy to Vercel
make deploy-gh-pages    # Deploy to GitHub Pages
```

### Utilities

```bash
make status             # Show project status
make clean              # Clean build artifacts
make setup              # Initial project setup
```

---

## Docker Services

### Development Service

**Container:** `edite-front-dev`  
**Port:** `5173`  
**Features:**
- Hot reload enabled
- Volume mounted for live code changes
- Mock mode enabled by default

**Access:** http://localhost:5173

```bash
# Start
make docker-dev

# View logs
make docker-logs

# Stop
make docker-stop
```

### Production Service

**Container:** `edite-front-prod`  
**Port:** `8080`  
**Features:**
- Optimized build
- Nginx web server
- Gzip compression
- Security headers
- Health check endpoint

**Access:** http://localhost:8080

```bash
# Start
make docker-prod

# Check health
curl http://localhost:8080/health

# Stop
make docker-stop
```

### Test Service

**Container:** `edite-front-test`  
**Features:**
- Runs Vitest tests
- Generates coverage reports
- Exits after tests complete

```bash
# Run tests
make docker-test

# Run with coverage
docker-compose run --rm test npm run test:coverage
```

---

## Docker Compose Configuration

### Services Overview

```yaml
services:
  dev:      # Development with hot reload
  prod:     # Production with nginx
  test:     # Test runner
```

### Environment Variables

**Development:**
```env
NODE_ENV=development
VITE_MOCK_MODE=true
```

**Production:**
```env
NODE_ENV=production
```

### Volumes

Development service mounts:
- `.:/app` - Source code
- `/app/node_modules` - Node modules (anonymous volume)

---

## Dockerfile Details

### Production Dockerfile (Multi-stage)

**Stage 1: Builder**
- Base: `node:18-alpine`
- Installs dependencies
- Builds application

**Stage 2: Production**
- Base: `nginx:alpine`
- Copies built assets
- Configures nginx
- Exposes port 80

**Size:** ~25MB (optimized)

### Development Dockerfile

- Base: `node:18-alpine`
- Installs all dependencies
- Runs Vite dev server
- Exposes port 5173

---

## Common Workflows

### Local Development

```bash
# Option 1: Without Docker
make install
make dev

# Option 2: With Docker
make docker-dev
```

### Testing

```bash
# Run tests locally
make test

# Run tests in Docker
make docker-test

# Generate coverage
make test-coverage
```

### Production Build

```bash
# Build locally
make build
make preview

# Build and run in Docker
make docker-prod-build
```

### Deployment

```bash
# Build and deploy to Netlify
make deploy-netlify

# Or Vercel
make deploy-vercel

# Or GitHub Pages
make deploy-gh-pages
```

---

## Troubleshooting

### Port Already in Use

```bash
# Find process using port 5173
lsof -i :5173

# Or use different port
docker-compose run -p 3000:5173 dev
```

### Container Won't Start

```bash
# View logs
make docker-logs

# Rebuild from scratch
make docker-clean
make docker-dev-build
```

### Permission Issues

```bash
# Fix file permissions
sudo chown -R $USER:$USER .

# Or run as root
docker-compose run --user root dev sh
```

### Out of Disk Space

```bash
# Clean Docker system
docker system prune -a

# Clean project
make clean
make docker-clean
```

---

## Best Practices

### Development

1. **Use Docker for consistency** across team
2. **Mount volumes** for hot reload
3. **Use `.dockerignore`** to exclude unnecessary files
4. **Keep containers running** during development

### Production

1. **Use multi-stage builds** for smaller images
2. **Enable health checks** for monitoring
3. **Configure nginx** for optimal performance
4. **Use environment variables** for configuration

### CI/CD

1. **Run tests in Docker** for consistency
2. **Build production image** in CI
3. **Push to registry** (Docker Hub, ECR, etc.)
4. **Deploy from registry** to production

---

## Advanced Usage

### Custom Environment Variables

Create `.env.local`:

```env
VITE_API_BASE_URL=http://custom-api.com
VITE_MOCK_MODE=false
```

Then:

```bash
docker-compose --env-file .env.local up dev
```

### Multiple Environments

```bash
# Development
docker-compose -f docker-compose.yml up dev

# Staging
docker-compose -f docker-compose.staging.yml up

# Production
docker-compose -f docker-compose.prod.yml up
```

### Debugging in Container

```bash
# Open shell
make docker-shell

# Install debugging tools
npm install -g node-inspect

# Run with debugger
docker-compose run --rm -p 9229:9229 dev node --inspect=0.0.0.0:9229
```

---

## Performance Optimization

### Build Cache

Docker uses layer caching. To optimize:

1. Copy `package*.json` first
2. Install dependencies
3. Copy source code last

### Image Size

Current sizes:
- Development: ~400MB
- Production: ~25MB

To reduce further:
- Use `.dockerignore`
- Multi-stage builds
- Alpine base images

### Network

Use Docker networks for service communication:

```yaml
networks:
  edite-network:
    driver: bridge
```

---

## Monitoring

### Health Checks

Production container includes health check:

```bash
# Check health
docker inspect edite-front-prod | grep -A 10 Health

# Manual check
curl http://localhost:8080/health
```

### Logs

```bash
# Follow logs
make docker-logs

# Specific service
docker-compose logs -f dev

# Last 100 lines
docker-compose logs --tail=100 prod
```

### Resource Usage

```bash
# Container stats
docker stats edite-front-dev

# Disk usage
docker system df
```

---

## Security

### Best Practices

1. **Don't run as root** in production
2. **Use official base images** (node:alpine, nginx:alpine)
3. **Scan for vulnerabilities**: `docker scan edite-front`
4. **Keep images updated**: Rebuild regularly
5. **Use secrets** for sensitive data

### Nginx Security Headers

Already configured:
- X-Frame-Options
- X-Content-Type-Options
- X-XSS-Protection
- Referrer-Policy

---

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Docker Build

on: [push]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Build
        run: make docker-prod-build
      - name: Test
        run: make docker-test
```

### GitLab CI Example

```yaml
docker-build:
  script:
    - make docker-prod-build
    - make docker-test
```

---

## Support

For issues:
- Check logs: `make docker-logs`
- Review documentation
- Open issue on GitHub

---

**Quick Reference Card**

```bash
# Setup
make setup

# Development
make docker-dev        # Start dev server
make docker-logs       # View logs
make docker-stop       # Stop containers

# Production
make docker-prod       # Start prod server
curl localhost:8080    # Test

# Testing
make docker-test       # Run tests

# Cleanup
make docker-clean      # Remove everything
```
