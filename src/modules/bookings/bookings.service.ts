import { pool } from "../../config/db";
import { AppError } from "../../utils/AppError";
import { IBookingPayload } from "./bookings.interface";

const getUserBookings = async(userId: number) =>{
  const bookings = await pool.query(
    `
    SELECT 
      bookings.id,  
      json_build_object(
        'id', events.id,
        'title', events.title,
        'date', events.date,
        'location', events.location
      ) AS event,
      bookings.tickets_booked, bookings.total_price, bookings.status, bookings.created_at
    FROM bookings 
    INNER JOIN events ON bookings.event_id = events.id
    WHERE bookings.attendee_id = $1
    ORDER BY created_at DESC
    `, [userId]
  )
  return bookings.rows;
}

const bookEventTickets = async (userId: number, payload: IBookingPayload) => {
  const { event_id, tickets_booked } = payload;
  const event = await pool.query(
    `
    SELECT id, organizer_id, date, available_seats, price FROM events WHERE id = $1
    `,
    [event_id],
  );

  if (event.rowCount === 0) {
    throw new AppError(404, "Event Not Found");
  }

  const { id, organizer_id, date, available_seats, price } = event.rows[0];

  if (organizer_id === userId) {
    throw new AppError(403, "Organizers cannot book their own events");
  }

  if (new Date() > new Date(date)) {
    throw new AppError(400, "Cannot book an event that has already passed");
  }

  if (available_seats < tickets_booked) {
    throw new AppError(400, "Sold Out / Insufficient seats");
  }

  const total_price = price * tickets_booked;

  const booking = await pool.query(
    `
    INSERT INTO bookings( 
    event_id,
    attendee_id,
    tickets_booked,
    total_price,
    status)
    VALUES($1, $2, $3, $4, $5) RETURNING *
    `,
    [id, userId, tickets_booked, total_price, "confirmed"],
  );

  return booking.rows[0];
};

export const bookingsService = {
  getUserBookings,
  bookEventTickets,
};
