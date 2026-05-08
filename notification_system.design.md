# Vehicle Notification & Maintenance System Design

## Project Overview
This is a Node.js/Express-based system for managing vehicle maintenance notifications and scheduling across multiple depots.

## Architecture

### Components

#### 1. **Logging Middleware** (`loggingMiddleware.js`)
- Logs all incoming HTTP requests with timestamp and method
- Logs response status codes
- Provides request/response tracking for debugging

#### 2. **Notification Service** (`notification_app_be.js`)
- Backend API for managing notifications
- Handles notification types: result, reminder, alert
- Endpoints:
  - `GET /` - Health check
  - `GET /notifications` - Retrieve all notifications

**Data Structure:**
```json
{
  "ID": "uuid",
  "Type": "result|reminder|alert",
  "Message": "string",
  "Timestamp": "ISO-8601 timestamp"
}
```

#### 3. **Vehicle Maintenance Scheduler** (`vechile_maintence_scheduler.js`)
- Backend API for maintenance task scheduling
- Manages depot information and maintenance tasks
- Endpoints:
  - `GET /` - Health check
  - `GET /depots` - List all depots with mechanical hours
  - `GET /maintenance-tasks` - List all scheduled maintenance tasks

**Data Structures:**

Depots:
```json
{
  "id": "number",
  "mechanicalHours": "number"
}
```

Maintenance Tasks:
```json
{
  "taskId": "uuid",
  "duration": "hours",
  "impact": "priority (1-5)"
}
```

#### 4. **Main Application** (`index.js`)
- Entry point for the entire system
- Combines notification and maintenance services
- Mounts sub-applications under `/api` prefix
- Provides unified health check endpoint

### API Structure

```
GET /                           - Main API health check
├── GET /api/notifications      - Notification service
│   ├── GET /                   - Health check
│   └── GET /notifications      - List all notifications
│
└── GET /api/maintenance        - Maintenance scheduler
    ├── GET /                   - Health check
    ├── GET /depots             - List depots
    └── GET /maintenance-tasks  - List tasks
```

## Dependencies
- `express` (^5.2.1) - Web framework
- `nodejs` - Runtime

## Installation & Running

```bash
# Install dependencies
npm install

# Start the server
node index.js

# Server will run on port 3000 (or PORT environment variable)
```

## Key Features
- ✅ Centralized request logging
- ✅ Modular service architecture
- ✅ RESTful API design
- ✅ Error handling
- ✅ CORS-ready structure

## Future Enhancements
- Database integration for persistent storage
- Authentication & authorization
- Real-time notifications with WebSockets
- Advanced scheduling algorithms
- Email/SMS notification support
- Analytics dashboard
