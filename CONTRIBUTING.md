# Contributing to StudySync 🚀

Thank you for your interest in contributing to StudySync! This document provides guidelines and information for contributors.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Contributing Guidelines](#contributing-guidelines)
- [Pull Request Process](#pull-request-process)
- [Issue Reporting](#issue-reporting)
- [Development Workflow](#development-workflow)
- [Testing Guidelines](#testing-guidelines)
- [Code Style](#code-style)
- [Documentation](#documentation)

## 🤝 Code of Conduct

By participating in this project, you agree to abide by our Code of Conduct:

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on what's best for the community
- Show empathy towards other community members
- Accept constructive criticism gracefully

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL 14+
- Git
- A GitHub account

### Fork and Clone

1. Fork the repository on GitHub
2. Clone your fork locally:
```bash
git clone https://github.com/yourusername/studysync.git
cd studysync
```

3. Add the upstream repository:
```bash
git remote add upstream https://github.com/originalowner/studysync.git
```

## 🛠️ Development Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Setup
```bash
cp env.example .env.local
# Edit .env.local with your configuration
```

### 3. Database Setup
```bash
# Start PostgreSQL service
# Create database
createdb studysync

# Run migrations
npx prisma migrate dev

# Seed database
npx prisma db seed
```

### 4. Start Development Server
```bash
npm run dev
```

## 📝 Contributing Guidelines

### Types of Contributions

We welcome several types of contributions:

- **🐛 Bug Fixes** - Fix issues and improve stability
- **✨ New Features** - Add new functionality
- **📚 Documentation** - Improve docs and examples
- **🎨 UI/UX Improvements** - Enhance user experience
- **🧪 Tests** - Add or improve test coverage
- **🔧 Refactoring** - Improve code quality and structure

### Before You Start

1. **Check existing issues** - Look for open issues that match your interests
2. **Create an issue** - For significant changes, create an issue first to discuss
3. **Assign yourself** - Comment on the issue to let others know you're working on it

## 🔄 Pull Request Process

### 1. Create a Feature Branch
```bash
git checkout -b feature/your-feature-name
# or
git checkout -b bugfix/issue-number
```

### 2. Make Your Changes
- Write clean, readable code
- Follow existing code patterns
- Add tests for new functionality
- Update documentation as needed

### 3. Test Your Changes
```bash
# Run linting
npm run lint

# Run tests
npm run test

# Run E2E tests
npm run test:e2e

# Build the project
npm run build
```

### 4. Commit Your Changes
```bash
git add .
git commit -m "feat: add new flashcard category filter"
```

Use conventional commit messages:
- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation changes
- `style:` - Code style changes
- `refactor:` - Code refactoring
- `test:` - Test additions/changes
- `chore:` - Build process or auxiliary tool changes

### 5. Push and Create PR
```bash
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub with:
- Clear title and description
- Reference to related issues
- Screenshots for UI changes
- Testing instructions

## 🐛 Issue Reporting

### Bug Reports

When reporting bugs, please include:

1. **Clear title** - Brief description of the issue
2. **Steps to reproduce** - Detailed steps to reproduce the bug
3. **Expected behavior** - What should happen
4. **Actual behavior** - What actually happens
5. **Environment** - OS, browser, Node.js version
6. **Screenshots** - If applicable
7. **Error messages** - Full error logs

### Feature Requests

For feature requests, please include:

1. **Clear title** - Brief description of the feature
2. **Problem description** - What problem does this solve?
3. **Proposed solution** - How should it work?
4. **Alternatives considered** - Other solutions you've thought about
5. **Additional context** - Any other relevant information

## 🔄 Development Workflow

### Branch Naming Convention

- `feature/feature-name` - New features
- `bugfix/issue-number` - Bug fixes
- `hotfix/issue-number` - Critical bug fixes
- `docs/update-readme` - Documentation updates
- `refactor/component-name` - Code refactoring

### Commit Message Format

```
type(scope): description

[optional body]

[optional footer]
```

Examples:
```
feat(flashcards): add difficulty-based filtering
fix(auth): resolve Google OAuth redirect issue
docs(api): update authentication endpoints
```

### Code Review Process

1. **Automated Checks** - CI/CD pipeline runs tests and linting
2. **Peer Review** - At least one team member reviews the code
3. **Testing** - Reviewer tests the changes locally
4. **Approval** - Changes are approved and merged

## 🧪 Testing Guidelines

### Unit Tests
- Write tests for all new functions and components
- Aim for >80% code coverage
- Test both happy path and edge cases
- Use descriptive test names

### Integration Tests
- Test API endpoints
- Test database interactions
- Test authentication flows

### E2E Tests
- Test critical user journeys
- Test cross-browser compatibility
- Test responsive design

### Running Tests
```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:coverage

# Watch mode
npm run test:watch
```

## 🎨 Code Style

### TypeScript
- Use strict TypeScript configuration
- Define interfaces for all data structures
- Use proper typing for function parameters and return values
- Avoid `any` type unless absolutely necessary

### React Components
- Use functional components with hooks
- Use TypeScript interfaces for props
- Keep components small and focused
- Use proper naming conventions

### CSS/Styling
- Use Tailwind CSS utility classes
- Follow mobile-first responsive design
- Use consistent spacing and color schemes
- Avoid inline styles

### File Organization
- Group related files in folders
- Use descriptive file names
- Keep components in `/src/components`
- Keep utilities in `/src/utils`

## 📚 Documentation

### Code Documentation
- Add JSDoc comments for functions
- Document complex algorithms
- Explain business logic
- Update README for new features

### API Documentation
- Document all API endpoints
- Include request/response examples
- Document authentication requirements
- Update API changelog

### User Documentation
- Update user guides for new features
- Add screenshots for UI changes
- Document configuration options
- Provide troubleshooting guides

## 🏷️ Release Process

### Version Numbering
We use [Semantic Versioning](https://semver.org/):
- `MAJOR` - Breaking changes
- `MINOR` - New features (backward compatible)
- `PATCH` - Bug fixes (backward compatible)

### Release Checklist
- [ ] All tests pass
- [ ] Documentation updated
- [ ] Changelog updated
- [ ] Version bumped
- [ ] Release notes written
- [ ] GitHub release created

## 🆘 Getting Help

### Resources
- 📖 [Documentation](https://docs.studysync.app)
- 💬 [Discord Community](https://discord.gg/studysync)
- 🐛 [GitHub Issues](https://github.com/yourusername/studysync/issues)
- 📧 [Email Support](mailto:support@studysync.app)

### Questions?
- Ask questions in GitHub Discussions
- Join our Discord community
- Reach out to maintainers directly

## 🙏 Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Project documentation
- Community highlights

Thank you for contributing to StudySync! 🎉
