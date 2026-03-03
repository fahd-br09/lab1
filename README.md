## Setup

npm install
npm start

## API Endpoints

### Register
POST /api/auth/register
Body: { "email": "user@example.com", "password": "password123" }

### Login
POST /api/auth/login
Body: { "email": "user@example.com", "password": "password123" }
Returns: { "token": "jwt-token", "userId": "id" }

### Create Task
POST /api/tasks
Headers: Authorization: Bearer <token>
Body: { "title": "Task title", "description": "Task description" }

### Get Tasks
GET /api/tasks
Headers: Authorization: Bearer <token>

### Update Task
PUT /api/tasks/:id
Headers: Authorization: Bearer <token>
Body: { "title": "New title", "completed": true }

### Delete Task
DELETE /api/tasks/:id
Headers: Authorization: Bearer <token>
