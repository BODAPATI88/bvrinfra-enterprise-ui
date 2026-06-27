# Contributing to bvrinfra-enterprise-ui

Thank you for your interest in contributing!

## Getting Started

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0 or yarn >= 3.0.0
- Git
- Code editor (VS Code recommended)

### Setup

```bash
# Clone repository
git clone https://github.com/BODAPATI88/bvrinfra-enterprise-ui.git
cd bvrinfra-enterprise-ui

# Install dependencies
npm install

# Create feature branch
git checkout -b feature/your-feature-name

# Copy environment file
cp .env.example .env.local

# Start development server
npm run dev
```

## Development Workflow

### 1. Create Feature Branch

```bash
git checkout -b feature/descriptive-name
# or
git checkout -b fix/issue-description
```

### 2. Make Changes

- Follow TypeScript best practices
- Use functional components with hooks
- Write meaningful component names
- Add JSDoc comments for complex logic
- Keep components small and focused

### 3. Write Tests

```bash
# Create test file
vim tests/components/MyComponent.test.tsx

# Run tests
npm run test

# Run with coverage
npm run test:coverage
```

### 4. Format & Lint

```bash
# Format code
npm run format

# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Type check
npm run type-check
```

### 5. Commit Changes

```bash
git add .
git commit -m "feat: add new dashboard component"
git push origin feature/your-feature-name
```

## Code Style Guide

### React Components

```typescript
// Use functional components
import { FC, useState } from 'react';

interface MyComponentProps {
  title: string;
  onClose?: () => void;
}

/**
 * MyComponent description
 * @param title - Component title
 * @param onClose - Callback when closed
 */
const MyComponent: FC<MyComponentProps> = ({ title, onClose }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="my-component">
      <h1>{title}</h1>
      {isOpen && <div>Content</div>}
    </div>
  );
};

export default MyComponent;
```

### Styling with Tailwind

```typescript
// Use Tailwind classes
const MyComponent = () => {
  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-md">
      <h2 className="text-lg font-semibold text-gray-900">Title</h2>
      <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
        Action
      </button>
    </div>
  );
};
```

## Testing

### Test Structure

```typescript
// tests/components/Button.test.tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Button from '../../src/components/Button';

describe('Button Component', () => {
  it('renders with text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('calls onClick when clicked', async () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    
    const button = screen.getByText('Click');
    await userEvent.click(button);
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

## Commit Message Guidelines

Use conventional commits:

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style (formatting)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks
- `perf`: Performance improvements

### Examples

```
feat(dashboard): add metrics visualization

Implement real-time metrics display with charts.
Integrates with new metrics API endpoint.

Closes #456

---

fix(auth): correct token refresh logic

Fixed issue where tokens were not refreshing correctly
after expiration.

Closes #123
```

## Pull Request Process

### Before Submitting
1. [ ] Tests pass: `npm run test`
2. [ ] Code formatted: `npm run format`
3. [ ] Linting passes: `npm run lint`
4. [ ] No TypeScript errors: `npm run type-check`
5. [ ] Documentation updated
6. [ ] No breaking changes

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## How to Test
Steps to verify the changes

## Screenshots (if applicable)
[Add images here]

## Checklist
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] Code formatted
- [ ] Linting passes
- [ ] No TypeScript errors

## Related Issues
Closes #123
```

## Questions?

Feel free to:
- Open an issue for questions
- Comment on related PRs
- Ask in discussions

Thank you for contributing!
