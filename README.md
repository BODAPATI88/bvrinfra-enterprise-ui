# BVRInfra Enterprise UI

## Overview

BVRInfra Enterprise UI is a modern, scalable web application built with React and TypeScript. It provides a comprehensive dashboard for infrastructure management, monitoring, and administration.

## Key Features

- 📊 **Dashboard**: Real-time metrics and KPIs
- 🔐 **Authentication**: Secure JWT-based auth
- 📈 **Analytics**: Advanced reporting and visualization
- 🎨 **Responsive Design**: Mobile-friendly interface
- 🚀 **Performance**: Optimized bundle size
- ♿ **Accessibility**: WCAG 2.1 compliant
- 🌙 **Dark Mode**: Theme switching
- 📱 **Progressive**: PWA capabilities

## Tech Stack

| Component | Technology |
|-----------|------------|
| Frontend | React 18+ |
| Language | TypeScript |
| Styling | Tailwind CSS |
| State | Redux Toolkit |
| API | Axios |
| Testing | Jest + React Testing Library |
| Build | Vite |
| Deployment | Docker, Kubernetes |

## Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0 or yarn >= 3.0.0
- Git
- Docker (for containerization)

## Quick Start

### 1. Clone Repository

```bash
git clone https://github.com/BODAPATI88/bvrinfra-enterprise-ui.git
cd bvrinfra-enterprise-ui
```

### 2. Install Dependencies

```bash
# Using npm
npm install

# Or using yarn
yarn install
```

### 3. Environment Setup

```bash
# Copy environment template
cp .env.example .env.local

# Edit .env.local with your configuration
vim .env.local
```

### 4. Start Development Server

```bash
# Using npm
npm run dev

# Or using yarn
yarn dev
```

Access at: http://localhost:5173

### 5. Build for Production

```bash
# Using npm
npm run build

# Or using yarn
yarn build
```

## Project Structure

```
bvrinfra-enterprise-ui/
├── README.md
├── package.json
├── tsconfig.json
├── vite.config.ts
├── .env.example
├── .gitignore
│
├── public/
│   ├── index.html
│   ├── favicon.ico
│   └── icons/
│
├── src/
│   ├── index.tsx
│   ├── App.tsx
│   ├── main.css
│   │
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Footer.tsx
│   │   │
│   │   ├── Dashboard/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── MetricsCard.tsx
│   │   │   └── Charts.tsx
│   │   │
│   │   ├── Common/
│   │   │   ├── Button.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Loader.tsx
│   │   │   └── Alert.tsx
│   │   │
│   │   └── Forms/
│   │       ├── LoginForm.tsx
│   │       └── SettingsForm.tsx
│   │
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── Infrastructure.tsx
│   │   ├── Monitoring.tsx
│   │   ├── Settings.tsx
│   │   ├── Login.tsx
│   │   └── NotFound.tsx
│   │
│   ├── services/
│   │   ├── api.ts
│   │   ├── auth.ts
│   │   ├── infrastructure.ts
│   │   └── monitoring.ts
│   │
│   ├── store/
│   │   ├── index.ts
│   │   ├── authSlice.ts
│   │   ├── infrastructureSlice.ts
│   │   └── uiSlice.ts
│   │
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useFetch.ts
│   │   └── useLocalStorage.ts
│   │
│   ├── utils/
│   │   ├── constants.ts
│   │   ├── helpers.ts
│   │   └── validators.ts
│   │
│   ├── types/
│   │   ├── index.ts
│   │   ├── api.ts
│   │   └── models.ts
│   │
│   └── styles/
│       ├── globals.css
│       ├── variables.css
│       └── themes.css
│
├── tests/
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── __mocks__/
│
├── .github/
│   └── workflows/
│       ├── ci.yml
│       ├── build.yml
│       └── deploy.yml
│
└── docker/
    ├── Dockerfile
    ├── Dockerfile.prod
    └── docker-compose.yml
```

## Development

### Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm run test

# Run tests with coverage
npm run test:coverage

# Lint code
npm run lint

# Format code
npm run format

# Type checking
npm run type-check
```

### Code Style

```bash
# Format with Prettier
npm run format

# Lint with ESLint
npm run lint

# Fix linting issues
npm run lint:fix
```

## API Integration

### Configuration

```typescript
// src/services/api.ts
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

// Add auth interceptor
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
```

### Usage

```typescript
// In components
import { useEffect, useState } from 'react';
import api from '../services/api';

function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .get('/dashboard/metrics')
      .then((response) => setData(response.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return <div>{/* Render data */}</div>;
}
```

## Testing

### Unit Tests

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Test Structure

```typescript
// tests/components/Button.test.tsx
import { render, screen } from '@testing-library/react';
import Button from '../../src/components/common/Button';

describe('Button Component', () => {
  it('should render button with text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('should call onClick handler', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    screen.getByText('Click').click();
    expect(handleClick).toHaveBeenCalled();
  });
});
```

## Deployment

### Docker Build

```bash
# Build image
docker build -f docker/Dockerfile -t bvrinfra-ui:latest .

# Run container
docker run -p 3000:3000 bvrinfra-ui:latest
```

### Docker Compose

```bash
# Start services
docker-compose -f docker/docker-compose.yml up -d

# Stop services
docker-compose down
```

### Kubernetes Deployment

```bash
# Apply deployment
kubectl apply -f k8s/deployment.yaml

# Check status
kubectl get pods
kubectl logs <pod-name>
```

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for detailed instructions.

## Performance Optimization

### Bundle Size

```bash
# Analyze bundle size
npm run build:analyze
```

### Code Splitting

```typescript
// Use React.lazy for route-based code splitting
import { lazy, Suspense } from 'react';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Settings = lazy(() => import('./pages/Settings'));

function App() {
  return (
    <Suspense fallback={<Loader />}>
      <Dashboard />
    </Suspense>
  );
}
```

## Troubleshooting

### Port Already in Use

```bash
# Use different port
PORT=3001 npm run dev
```

### Module Not Found

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors

```bash
# Clear Vite cache
rm -rf dist .vite
npm run build
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

MIT License - See [LICENSE](LICENSE) for details.

## Support

For issues and questions:
- Create an issue on GitHub
- Check documentation in `docs/`
- Email: support@bvrinfra.in
