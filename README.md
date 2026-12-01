
# Event Hive

Event Hive is a backend platform for event management and ticket booking. It has been built with Node.js, Express.js, TypeScript, and PostgreSQL. It allows us to create and manage events, discover events, book tickets, and manage bookings with secure authentication and role-based authorization. It has Event ownership verification logic. It includes automatic seat availability management. It also has input validation and centralized error handling middleware.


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


