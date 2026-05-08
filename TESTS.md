# Testing Documentation

SpendLogic uses **Vitest** for unit testing and **GitHub Actions** for continuous integration.

## Test Suite Overview

Our primary focus is the `auditEngine`, as it contains the critical financial logic of the application.

### `tests/auditEngine.test.ts`
- **Team Size Fit**: Verifies that the engine flags under-utilized team plans (e.g., 1 person on a 5-seat minimum plan).
- **Cross-Tool Optimization**: Ensures the engine suggests cheaper alternatives within the same category (e.g., Windsurf vs. Cursor).
- **API Crossover**: Tests the logic that identifies when low-usage users on expensive plans should move to direct API usage.
- **Aggregate Calculations**: Validates that total savings and savings tiers are correctly calculated across multiple disparate tools.

## How to Run Tests

### Local Execution
To run the tests in your local environment:
```bash
npm run test
```
Or for watch mode:
```bash
npx vitest
```

### CI Execution
The tests are automatically run on every push and pull request to the `main` branch via GitHub Actions. You can view the status in the "Actions" tab of the repository.

## Coverage Goals
- **Audit Engine**: 100% branch coverage.
- **API Routes**: Integration tests for validation and Supabase connectivity (Planned for v1.1).
- **Components**: Snapshot testing for core UI blocks (Planned for v1.1).
