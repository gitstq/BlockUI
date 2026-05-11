# Contributing to BlockUI 🧱

Thank you for your interest in contributing to BlockUI! This guide outlines the process.

## Development Setup

```bash
# Clone the repository
git clone https://github.com/gitstq/BlockUI.git
cd BlockUI

# Install dependencies
npm install

# Start development
npm run dev

# Run tests
npm test

# Type check
npm run lint

# Build
npm run build
```

## Project Structure

```
BlockUI/
├── src/
│   ├── components/       # All UI components
│   │   ├── data-table/   # Advanced data table
│   │   ├── schema-form/  # Schema-driven form
│   │   ├── filter-bar/   # Filter condition bar
│   │   ├── stat-card/    # Statistics card
│   │   ├── chart-panel/  # Chart container
│   │   ├── sidebar-layout/ # Sidebar navigation
│   │   ├── command-palette/ # Command palette
│   │   ├── empty-state/  # Empty state
│   │   ├── error-boundary/ # Error boundary
│   │   └── confirm-dialog/ # Confirm dialog
│   ├── hooks/            # React hooks
│   ├── lib/              # Utility functions
│   ├── types/            # TypeScript types
│   ├── styles/           # Global CSS
│   └── index.ts          # Entry point
├── src/__tests__/        # Unit tests
└── package.json
```

## Commit Convention

We follow the Angular commit convention:

- `feat: add new component`
- `fix: fix pagination bug`
- `docs: update README`
- `refactor: restructure utils`
- `test: add unit tests`
- `chore: update dependencies`

## Pull Request Process

1. Fork the repository
2. Create a feature branch (`git checkout -b feat/my-feature`)
3. Make your changes
4. Ensure tests pass (`npm test`)
5. Ensure types check (`npm run lint`)
6. Commit with conventional message
7. Push and open a Pull Request

## Reporting Issues

Please use GitHub Issues to report bugs or request features. Include:
- A clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Environment details (OS, Node.js version, browser)

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
