# Contributing to LEKX Online Tickets

Thank you for your interest in contributing to LEKX Online Tickets! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Help others learn and grow
- Follow the project's coding standards

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/lekx-online-tickets.git`
3. Create a new branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Test thoroughly
6. Commit your changes: `git commit -m "Add: description of changes"`
7. Push to your fork: `git push origin feature/your-feature-name`
8. Create a Pull Request

## Development Setup

Follow the setup instructions in [SETUP_GUIDE.md](SETUP_GUIDE.md) to get your development environment ready.

## Coding Standards

### TypeScript
- Use TypeScript for all new code
- Define proper types and interfaces
- Avoid `any` type when possible
- Use meaningful variable names

### React/Next.js
- Use functional components with hooks
- Follow Next.js 14 App Router conventions
- Use TypeScript for component props
- Keep components small and focused

### Styling
- Use Tailwind CSS utility classes
- Follow the existing design system
- Maintain responsive design
- Use LEKX color palette (gold/orange accents)

### API Routes
- Validate all inputs
- Use proper HTTP status codes
- Handle errors gracefully
- Document endpoints

### Database
- Use Prisma ORM
- Write migrations for schema changes
- Keep queries efficient
- Handle database errors

## Commit Message Format

Use clear, descriptive commit messages:

```
Add: Feature description
Fix: Bug description
Update: Change description
Refactor: Refactoring description
Docs: Documentation update
Style: Formatting changes
Test: Test additions/changes
Chore: Maintenance tasks
```

Examples:
- `Add: User profile page`
- `Fix: Payment webhook validation`
- `Update: Trip booking flow`
- `Refactor: API route structure`

## Pull Request Process

1. Update documentation if needed
2. Add tests for new features
3. Ensure all tests pass
4. Update CHANGELOG.md
5. Request review from maintainers
6. Address review comments
7. Wait for approval before merging

## Testing

Before submitting a PR:
- Test all new features thoroughly
- Test on multiple browsers
- Test responsive design
- Test payment flows (use test mode)
- Test QR code scanning
- Check for console errors

## Documentation

- Update README.md for major changes
- Add JSDoc comments for complex functions
- Update API documentation
- Add examples for new features

## Feature Requests

Have an idea? Open an issue with:
- Clear description
- Use case
- Proposed solution
- Any mockups or examples

## Bug Reports

Found a bug? Open an issue with:
- Clear title and description
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots if applicable
- Environment details (OS, browser, etc.)

## Questions?

- Open an issue for questions
- Check existing issues first
- Be specific and detailed

## License

By contributing, you agree that your contributions will be licensed under the same license as the project.

---

Thank you for contributing to LEKX Online Tickets! 🚀

