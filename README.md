
# Event Hive

Event Hive is a backend platform for event management and ticket booking. It has been built with Node.js, Express.js, TypeScript, and PostgreSQL. It allows us to create and manage events, discover events, book tickets, and manage bookings with secure authentication and role-based authorization. It has Event ownership verification logic. It includes automatic seat availability management. It also has input validation and centralized error handling middleware.

## Project Links

- **GitHub Repository:** <https://github.com/mithunmodakdu/event-hive>
- **Live Deployment:** <https://event-hive-sigma-teal.vercel.app>
- **Interview Video:** <https://drive.google.com/file/d/15THeXf2TRI-pfqjFvgvoBRUYkPa4HPWO/view?usp=sharing>

## Technology Stack
- Node.js
- Express.js
- TypeScript
- PostgreSQL
- Bcryptjs
- JSON Web Token (JWT)
- Zod

## Features and Business Logic
### Authentication & User Roles
- User registration and login with JWT authentication.
- Role-based authorization (`attendee` and `organizer`).
- Attendee can browse events, book tickets, view bookings, and cancel bookings. 
- Organizer has all attendee permissions and can create, update, and delete own events. 
- Protected routes require a JWT token in the request headers. checkAuth middleware accepts both Authorization: Bearer <JWT_TOKEN> and Authorization: <JWT_TOKEN>.

### Events
- We can create, read, update, and delete events.
- We can search events by title and description.
- Only organizers can create events.
- Only event owners can update or delete their events.
- Events with confirmed bookings cannot be deleted.
- Updating total seats recalculates available seats based on confirmed tickets sold.

### Bookings
- We can book tickets for available events.
- User can view personal booking history.
- Organizers cannot book their own events.
- Users can only cancel their own bookings.
- Bookings cannot be cancelled more than once or after the event has started.


## Installation and Setup

### Prerequisites

- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the repository

```bash
git clone https://github.com/mithunmodakdu/event-hive
cd event-hive
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root. Use the following example as a template:

```env
PORT=3000
DATABASE_URL="postgresql://example_owner:example_password@ep-shiny-wave-bi6194nf.c-5.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
SALT_ROUND=9
JWT_SECRET="examplesecret"
JWT_EXPIRES_IN="7d"
```

The variable names with values above are an example. 

### 4. Login, Create database Project in NeonDB

Create a PostgreSQL database project in NeonDB and use connection_string as DATABASE_URL, for example:

```sql
CREATE DATABASE eventHive-DB;
```

### 5. Run the application

Start the development server:

```bash
npm run dev
```


## API Endpoints

| # | Method | Endpoint | Description |
|---|---|---|---|
| 1 | `POST` | `/api/v1/auth/signup` | A new user can register as attendee or organizer. |
| 2 | `POST` | `/api/v1/auth/login` | A registered user can Log in and receive a JWT token. |
| 3 | `POST` | `/api/v1/events` | Organizer can create a new event. |
| 4 | `GET` | `/api/v1/events` | Any user can retrieve all events. It supports optional search using `?search=keyword`. |
| 5 | `GET` | `/api/v1/events/:id` | Any user can retrieve a single event by ID|
| 6 | `PATCH` | `/api/v1/events/:id` | Event Owner (Organizer) can update event information. |
| 7 | `DELETE` | `/api/v1/events/:id` | Event Owner (Organizer) can delete an event if it has no confirmed bookings. |
| 8 | `POST` | `/api/v1/bookings` | Authenticated User can book tickets for an event. |
| 9 | `GET` | `/api/v1/bookings` | Authenticated User can retrieve the authenticated user's bookings. |
| 10 | `PATCH` | `/api/v1/bookings/:id/cancel` | Booking Owner can cancel a booking |

