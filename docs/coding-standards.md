# ParkNav - Coding Standards

## 1. Programming Language

TypeScript will be used for both the mobile application and backend.

Strict type checking should be enabled wherever practical.

## 2. Naming Conventions

- Variables and functions: camelCase.
- Classes, interfaces and types: PascalCase.
- Constants: camelCase by default; UPPER_SNAKE_CASE for global configuration constants.
- File names: kebab-case.

## 3. Formatting

- Use two spaces for indentation.
- Use semicolons.
- Use double quotes for strings.
- Keep functions focused on a single responsibility.
- Avoid unnecessary code duplication.

## 4. Architecture

- Separate application logic from user-interface components.
- Keep navigation algorithms independent of React Native.
- Use clearly defined interfaces and types.
- Avoid tightly coupling unrelated components.

## 5. Error Handling

- Handle expected errors explicitly.
- Avoid silently ignoring failures.
- Validate external data before using it.
- Provide meaningful error messages.

## 6. Testing

- Write unit tests for core business logic.
- Test graph operations and shortest-path calculations.
- Test important edge cases.
- Include integration tests for interactions between components.

## 7. Git Practices

- Use feature branches for individual tasks.
- Commit changes using meaningful messages.
- Submit pull requests to develop.
- Keep main stable.
- Do not commit secrets or environment credentials.
