# Loyalty Program API

A robust backend for managing customer loyalty, achievements, and cashback rewards, built with **Laravel 12**.

## Design Choices

- **Clean Architecture**: Business logic is decoupled from controllers using Services (e.g., `AchievementService`, `CashbackService`).
- **Event-Driven Nature**: Uses Reverb (Laravel's WebSocket server) to broadcast real-time updates for points, achievements, and cashback.
- **Purchase Simulation**: Purchase events are simulated via the `PurchaseController` and processed in the background using Jobs.
- **Role-Based Security**: Custom middleware ensures sensitive admin data is only accessible to authorized personnel. I.e, only users with the role of 'admin' can access the admin dashboard.
- **Resource Transformation**: Uses Eloquent Resources to maintain a strict API contract with the frontend.
- **Mock Cashback Integration**: Simulates real-world payment provider responses (success/failure) to show how the system handles reward fulfillment. Implemented using a factory pattern to decouple the service from specific payment providers, making it easy to swap or add new providers. e.g Paystack, Flutterwave
- **Asynchronous Idempotency**: Prevents duplicate points or rewards by using a Cache-based lock to ensure each purchase reference is only processed once.

## Setup Instructions

### Prerequisites

- PHP 8.4+
- Composer
- MySQL

### Installation

This project is containerized using Docker. All `docker compose` commands MUST be run from the **Project Root** (the directory containing the `docker-compose.yml` file):

1.  **Environment Setup**:

    ```bash
    cp .env.example .env
    ```

2.  **Start Services**:

    ```bash
    docker compose up -d
    ```

3.  **Bootstrap Application**:
    ```bash
    docker compose exec api php artisan key:generate
    docker compose exec api php artisan migrate --seed
    ```

## Running Tests

All tests should be executed from the **Project Root** within the Docker container to ensure environment consistency.

### Run all tests

```bash
docker compose exec api php artisan test
```

### Key Test Suites

- **`PurchaseTest`**: Validates the points calculation and achievement unlocking logic.
- **`AdminDashboardTest`**: Ensures roles and summary statistics are handled correctly.
- **`UserAchievementTest`**: Verifies user achievement retrieval.
