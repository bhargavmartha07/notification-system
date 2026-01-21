# System Architecture

## Overview
The Notification System follows an Event-Driven Architecture (EDA) to ensure high scalability and decoupling between the event producers (API) and consumers (Handlers).

## Components

### 1. API Service (The Producer)
- **Responsibility**: External entry point for all events.
- **Key Features**:
  - Rate Limiting (prevent DOS).
  - API Key Authentication.
  - Payload Validation (Zod).
  - Message Publishing (RabbitMQ).

### 2. Message Queue (RabbitMQ)
- **Responsibility**: Durable storage and delivery of events.
- **Topology**:
  - `notifications_queue`: Main queue for processing.
  - `notifications_queue_dlq`: Dead Letter Queue for failed messages after retries.

### 3. Consumer Service (The Subscriber)
- **Responsibility**: Asynchronous processing of messages.
- **Flow**:
  - Connects to RabbitMQ.
  - Consumes messages with a prefetch of 1 to prevent overloading.
  - Routes message to specific Handlers based on `eventType`.
  - Acknowledges message only after successful processing.
  - Implements retry logic via DLQ.

### 4. Handlers
- **Email Handler**: Simulates sending an email and logs the entry to the database.
- **In-App Handler**: Persists the notification directly to the database for user retrieval.

### 5. Database (PostgreSQL)
- **Schema**:
  - `Notification`: Stores userId, type, content, status (unread/read/sent/failed), and timestamps.
  - Indexed by `userId` and `status` for fast retrieval.

## Data Flow Diagram
```text
[Client] -> (REST API) -> [API Service] -> [RabbitMQ]
                                               |
                                               v
                                      [Consumer Service]
                                        /           \
                                [Email Handler] [In-App Handler]
                                        \           /
                                       [PostgreSQL DB]
```

## Resilience & Scalability
- **Horizontal Scaling**: Multiple instances of the Consumer service can be run to handle high throughput.
- **Fault Tolerance**: If the database or an external service is down, messages remain in RabbitMQ.
- **Retries**: Each message is retried up to 3 times before being moved to the DLQ for manual inspection.
