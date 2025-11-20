# Edite Front - Management Panel System

[![Vue 3](https://img.shields.io/badge/Vue-3.4-4FC08D?logo=vue.js)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?logo=vite)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A modern, modular web application for managing agents, conversations, knowledge items, and organizational structures. Built with Vue.js 3, TypeScript, and following WCAG 2.1 accessibility standards.

## ✨ Features

- 🎯 **Modular Architecture** - Self-contained feature modules for scalability
- ♿ **Accessible** - WCAG 2.1 Level AA compliant
- ⚡ **High Performance** - Sub-100ms cached queries, Lighthouse score > 90
- 📱 **Responsive** - Works seamlessly on mobile and desktop
- 🧪 **Test-Driven** - Comprehensive test coverage with Vitest
- 📊 **Analytics Dashboard** - Real-time KPIs and interactive charts
- 🔒 **Secure** - Token-based authentication
- 🎨 **Modern UI** - Clean, intuitive interface

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

#### Option 1: Using Docker (Recommended)

```bash
# Clone the repository
git clone https://github.com/your-org/edite-front.git
cd edite-front

# Start with Docker Compose
make docker-dev
# or
docker-compose up dev
```

Visit `http://localhost:5173` to see the application.

#### Option 2: Local Development

```bash
# Clone the repository
git clone https://github.com/your-org/edite-front.git
cd edite-front

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` to see the application.

### Mock Mode (Demo)

To run with mock data (no backend required):

```bash
# Copy environment file
cp .env.example .env

# Enable mock mode
echo "VITE_MOCK_MODE=true" >> .env

# Start dev server
npm run dev
```

**Demo Credentials:**
- Username: `demo`
- Password: `demo123`

## 📚 Documentation

### Architecture

- [Core Concepts](docs/architecture/01-core-concepts.md) - Modular architecture overview
- [Project Structure](docs/architecture/02-project-structure.md) - Directory organization
- [Module Development](docs/architecture/03-module-development.md) - How to create new modules
- [Data Flow](docs/architecture/04-data-flow.md) - Data flow patterns

### Requirements & Design

- [SRS IEEE 830](docs/SRS-IEEE-830.md) - Software Requirements Specification
- [Use Case Diagrams](docs/diagrams/use-case-diagram.md)
- [Sequence Diagrams](docs/diagrams/sequence-diagrams.md)
- [Component Diagrams](docs/diagrams/component-diagram.md)

### Deployment

- [Deployment Guide](docs/DEPLOYMENT.md) - Production deployment instructions

## 🛠️ Development

### Available Scripts

#### NPM Scripts

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run preview          # Preview production build

# Testing
npm run test             # Run tests
npm run test:ui          # Run tests with UI
npm run test:coverage    # Generate coverage report

# Code Quality
npm run lint             # Lint code
npm run type-check       # TypeScript type checking
```

#### Make Commands (Docker)

```bash
# Quick Start
make help                # Show all commands
make setup               # Initial project setup
make docker-dev          # Start development with Docker
make docker-prod         # Start production with Docker

# Testing
make test                # Run tests locally
make docker-test         # Run tests in Docker

# Management
make docker-logs         # View container logs
make docker-stop         # Stop containers
make docker-clean        # Clean Docker resources

# Deployment
make deploy-netlify      # Deploy to Netlify
make deploy-vercel       # Deploy to Vercel
```

See [Docker Guide](docs/DOCKER.md) for detailed documentation.

### Project Structure

```
edite-front/
├── src/
│   ├── modules/
│   │   ├── core/          # Core infrastructure
│   │   ├── shared/        # Shared components
│   │   ├── dashboard/     # Dashboard feature
│   │   ├── users/         # Users feature
│   │   └── auth/          # Authentication feature
│   ├── assets/            # Static assets
│   ├── config/            # Configuration files
│   └── main.ts            # Application entry point
├── tests/                 # Test utilities
├── docs/                  # Documentation
└── public/                # Public assets
```

## 🧪 Testing

The project uses Vitest for unit and integration testing.

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test -- --watch

# Generate coverage report
npm run test:coverage
```

**Coverage Goals:**
- Lines: > 80%
- Functions: > 80%
- Branches: > 80%

## 🎨 Code Style

- **TypeScript** for type safety
- **ESLint** for code linting
- **Prettier** for code formatting
- **Vue 3 Composition API** for components
- **Pinia** for state management

## 📦 Key Dependencies

- **Vue 3.4** - Progressive JavaScript framework
- **Vue Router 4.2** - Official router for Vue.js
- **Pinia 2.1** - State management
- **Axios 1.13** - HTTP client
- **Vite 5.0** - Build tool
- **Vitest 1.0** - Testing framework
- **TypeScript 5.3** - Type safety

## 🌐 Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## ♿ Accessibility

This application is built with accessibility in mind:

- WCAG 2.1 Level AA compliant
- Keyboard navigation support
- Screen reader compatible
- High contrast mode
- Adjustable font sizes

## 🔒 Security

- Token-based authentication
- Secure storage of credentials
- XSS protection
- CSRF protection
- HTTPS in production

## 📈 Performance

Target metrics:
- Initial load: < 3s
- API response (cached): < 100ms
- API response (uncached): < 500ms
- Lighthouse Performance: > 90
- Lighthouse Accessibility: > 90

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- Development Team - Initial work

## 🙏 Acknowledgments

- Vue.js team for the amazing framework
- All contributors and maintainers

## 📞 Support

For support, email support@example.com or open an issue in the repository.

---

**Built with ❤️ using Vue.js 3**
