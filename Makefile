# Makefile for Edite Front

.PHONY: help install dev build test clean docker-dev docker-prod docker-test docker-clean deploy

# Default target
.DEFAULT_GOAL := help

# Colors for output
BLUE := \033[0;34m
GREEN := \033[0;32m
YELLOW := \033[0;33m
RED := \033[0;31m
NC := \033[0m # No Color

## help: Show this help message
help:
	@echo "$(BLUE)Edite Front - Available Commands$(NC)"
	@echo ""
	@grep -E '^## [a-zA-Z_-]+:' $(MAKEFILE_LIST) | \
		awk 'BEGIN {FS = "## |:"}; {printf "  $(GREEN)%-20s$(NC) %s\n", $$2, $$3}'

## install: Install dependencies
install:
	@echo "$(BLUE)Installing dependencies...$(NC)"
	npm install
	@echo "$(GREEN)✓ Dependencies installed$(NC)"

## dev: Start development server
dev:
	@echo "$(BLUE)Starting development server...$(NC)"
	npm run dev

## build: Build for production
build:
	@echo "$(BLUE)Building for production...$(NC)"
	npm run build
	@echo "$(GREEN)✓ Build complete$(NC)"

## preview: Preview production build
preview: build
	@echo "$(BLUE)Starting preview server...$(NC)"
	npm run preview

## test: Run tests
test:
	@echo "$(BLUE)Running tests...$(NC)"
	npm run test

## test-ui: Run tests with UI
test-ui:
	@echo "$(BLUE)Starting test UI...$(NC)"
	npm run test:ui

## test-coverage: Generate test coverage report
test-coverage:
	@echo "$(BLUE)Generating coverage report...$(NC)"
	npm run test:coverage
	@echo "$(GREEN)✓ Coverage report generated$(NC)"

## lint: Lint code
lint:
	@echo "$(BLUE)Linting code...$(NC)"
	npm run lint
	@echo "$(GREEN)✓ Linting complete$(NC)"

## type-check: Run TypeScript type checking
type-check:
	@echo "$(BLUE)Running type check...$(NC)"
	npm run type-check
	@echo "$(GREEN)✓ Type check complete$(NC)"

## clean: Clean build artifacts and dependencies
clean:
	@echo "$(YELLOW)Cleaning build artifacts...$(NC)"
	rm -rf dist node_modules coverage .vite
	@echo "$(GREEN)✓ Clean complete$(NC)"

## docker-dev: Start development environment with Docker
docker-dev:
	@echo "$(BLUE)Starting Docker development environment...$(NC)"
	docker-compose up dev
	@echo "$(GREEN)✓ Development server running at http://localhost:5173$(NC)"

## docker-dev-build: Build and start development environment
docker-dev-build:
	@echo "$(BLUE)Building and starting Docker development environment...$(NC)"
	docker-compose up --build dev

## docker-prod: Start production environment with Docker
docker-prod:
	@echo "$(BLUE)Starting Docker production environment...$(NC)"
	docker-compose up -d prod
	@echo "$(GREEN)✓ Production server running at http://localhost:8080$(NC)"

## docker-prod-build: Build and start production environment
docker-prod-build:
	@echo "$(BLUE)Building and starting Docker production environment...$(NC)"
	docker-compose up --build -d prod
	@echo "$(GREEN)✓ Production server running at http://localhost:8080$(NC)"

## docker-test: Run tests in Docker
docker-test:
	@echo "$(BLUE)Running tests in Docker...$(NC)"
	docker-compose run --rm test

## docker-logs: View Docker logs
docker-logs:
	docker-compose logs -f

## docker-stop: Stop all Docker containers
docker-stop:
	@echo "$(YELLOW)Stopping Docker containers...$(NC)"
	docker-compose down
	@echo "$(GREEN)✓ Containers stopped$(NC)"

## docker-clean: Remove all Docker containers, images, and volumes
docker-clean:
	@echo "$(RED)Removing Docker containers, images, and volumes...$(NC)"
	docker-compose down -v --rmi all
	@echo "$(GREEN)✓ Docker cleanup complete$(NC)"

## docker-shell: Open shell in development container
docker-shell:
	@echo "$(BLUE)Opening shell in development container...$(NC)"
	docker-compose run --rm dev sh

## deploy-netlify: Deploy to Netlify
deploy-netlify: build
	@echo "$(BLUE)Deploying to Netlify...$(NC)"
	netlify deploy --prod --dir=dist
	@echo "$(GREEN)✓ Deployed to Netlify$(NC)"

## deploy-vercel: Deploy to Vercel
deploy-vercel: build
	@echo "$(BLUE)Deploying to Vercel...$(NC)"
	vercel --prod
	@echo "$(GREEN)✓ Deployed to Vercel$(NC)"

## deploy-gh-pages: Deploy to GitHub Pages
deploy-gh-pages: build
	@echo "$(BLUE)Deploying to GitHub Pages...$(NC)"
	npm run deploy
	@echo "$(GREEN)✓ Deployed to GitHub Pages$(NC)"

## status: Show project status
status:
	@echo "$(BLUE)Project Status:$(NC)"
	@echo ""
	@echo "  Node version:    $$(node --version)"
	@echo "  npm version:     $$(npm --version)"
	@echo "  Docker version:  $$(docker --version 2>/dev/null || echo 'Not installed')"
	@echo ""
	@if [ -d "dist" ]; then \
		echo "  $(GREEN)✓$(NC) Production build exists"; \
	else \
		echo "  $(YELLOW)○$(NC) No production build"; \
	fi
	@if [ -d "node_modules" ]; then \
		echo "  $(GREEN)✓$(NC) Dependencies installed"; \
	else \
		echo "  $(RED)✗$(NC) Dependencies not installed"; \
	fi
	@if docker-compose ps | grep -q "Up"; then \
		echo "  $(GREEN)✓$(NC) Docker containers running"; \
	else \
		echo "  $(YELLOW)○$(NC) No Docker containers running"; \
	fi

## setup: Initial project setup
setup: install
	@echo "$(BLUE)Setting up project...$(NC)"
	@if [ ! -f .env ]; then \
		cp .env.example .env 2>/dev/null || echo "VITE_MOCK_MODE=true" > .env; \
		echo "$(GREEN)✓ Created .env file$(NC)"; \
	fi
	@echo "$(GREEN)✓ Project setup complete$(NC)"
	@echo ""
	@echo "$(BLUE)Next steps:$(NC)"
	@echo "  1. Run 'make dev' to start development server"
	@echo "  2. Run 'make docker-dev' to start with Docker"
	@echo "  3. Run 'make test' to run tests"

## ci: Run CI checks (lint, type-check, test, build)
ci: lint type-check test build
	@echo "$(GREEN)✓ All CI checks passed$(NC)"
