# Loyalty Program Dashboard

A high performance React dashboard for monitoring and managing customer loyalty rewards.

## Design Choices

- **React Query (TanStack Query)**: Handles asynchronous data synchronization between the API and the UI.
- **Zustand**: Lightweight global state for authentication and UI preferences.
- **Vitest + RTL**: A modern testing stack providing fast feedback and focusing on user centric testing (accessibility and roles).
- **Real-time UI**: Integrated with Laravel Echo to listen for backend events and update the UI instantly without page refreshes.
- **Mock Authentication Flow**: Uses a simple in memory login system for Customers and Admins.

## Setup Instructions

### Prerequisites

- Node.js 20+
- npm or yarn

### Installation

This project is containerized using Docker. To set up the dashboard, run these commands from the **Project Root** (where `docker-compose.yml` is located):

1.  **Start Services**:

    ```bash
    docker compose up -d frontend
    ```

2.  **Accessing the App**:
    The dashboard will be available at [http://localhost:3000](http://localhost:3000).

## Running Tests

**Vitest** is used for unit and integration testing. These can be run directly inside the frontend container.

### Run tests in CLI

```bash
docker compose exec frontend npm run test
```

### Key Test Suites

- **Unit Tests**: Logic for currency formatting and status calculations.
- **Integration Tests**: Full flows for login, admin dashboard interactions, and modal state management.
- **Accessibility Tests**: Verifies that forms and components are correctly labeled with accessible attributes.

### Packages used for testing

- `vitest`
- `@testing-library/react`
- `jsdom`
- `@testing-library/jest-dom`
