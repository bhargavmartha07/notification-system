# Robust Event-Driven Notification System

A scalable, decoupled backend service built with TypeScript, Express, RabbitMQ, and PostgreSQL. This system processes incoming events via a message queue and dispatches various types of notifications (email, in-app).

## 🚀 Features

- **Event-Driven Architecture**: Decoupled API and Consumer services.
- **Asynchronous Processing**: Uses RabbitMQ for reliable message queuing.
- **Multiple Channels**: Supports Email (simulated) and In-App notifications.
- **RESTful API**: Clean endpoints for publishing events and managing notifications.
- **Robust Error Handling**: Implements Dead Letter Queues (DLQ) and retry mechanisms.
- **Rate Limiting**: Protects the API from abuse.
- **Type Safety**: Built entirely with TypeScript.
- **Containerized**: Fully Dockerized for easy setup and scaling.

## 🛠 Tech Stack

- **Backend**: Node.js, Express, TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Message Queue**: RabbitMQ
- **Validation**: Zod
- **Testing**: Jest, Supertest
- **Infrastructure**: Docker, Docker Compose

## 📋 API Endpoints

### Events
- `POST /api/events`: Publish a new event.
  - Headers: `x-api-key: your_api_key`
  - Body: `{ "eventType": "email" | "in-app", "payload": { ... } }`

### Notifications
- `GET /api/notifications/:userId`: Retrieve in-app notifications for a user.
  - Query Params: `page`, `limit`, `status` ('read'|'unread')
- `PUT /api/notifications/:notificationId/read`: Mark a notification as read.

## 🚦 Getting Started

### Prerequisites
- Docker and Docker Compose installed.

### Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone <repo-url>
   cd notification-system
   ```

2. **Configure Environment**:
   Copy `.env.example` to `.env` and adjust if needed.
   ```bash
   cp .env.example .env
   ```

3. **Start the System**:
   ```bash
   docker-compose up --build
   ```

This will bring up:
- **API Service**: http://localhost:3000
- **RabbitMQ Management**: http://localhost:15673 (Account: `guest`/`guest`)
- **RabbitMQ Port**: 5673 (Mapped from container 5672)
- **PostgreSQL Port**: 5433 (Mapped from container 5432)
- **Consumer Service**: Automatically starts and stays running in the background.

*Note: Default host ports were shifted (5673, 5433) to avoid conflicts with existing local services.*

### Running Tests
```bash
npm install
npm test
```

## 🏗 Architecture & Design Decisions

### Event-Driven Flow
The system is decoupled into an **API Service** (Producer) and a **Consumer Service** (Subscriber). This allows the API to remain highly responsive; it only performs basic validation before pushing the message to RabbitMQ and returning a `202 Accepted` to the client.

### Reliability & Retry Logic
- **Acknowledgment**: Messages are only removed from the queue (`ack`) after successful database persistence.
- **Retry Mechanism**: If a handler fails (e.g., DB timeout), the message is `nack`ed without requeue, which automatically routes it to the **Dead Letter Queue (DLQ)**.
- **Idempotency**: Handlers are designed to be idempotent where possible.

### Event Format
Events follow a strict schema validated by Zod:
```json
{
  "eventType": "email",
  "payload": {
    "userId": "user_1",
    "email": "test@example.com",
    "subject": "Welcome",
    "body": "Hi there!"
  }
}
```

## 📸 Screenshots

### RabbitMQ Dashboard
Demonstrates active queues and message flow.
![RabbitMQ Dashboard](screenshots/rabbitmq_dashboard.png)

### API Interaction (Postman)
Example of event ingestion.
![API Event Ingestion](screenshots/api_ingestion.png)

---

## 🛡 Security & Reliability
- **API Key Auth**: Simple header-based authentication using `x-api-key`.
- **Rate Limiting**: Integrated `express-rate-limit` to prevent event flooding.
- **Graceful Shutdown**: Services capture termination signals to close connections cleanly.
