import { pool } from "../../config/db";
import { AppError } from "../../utils/AppError";
import { IBookingPayload } from "./bookings.interface";

const cancelBooking = async (bookingId: string, userId: string) => {
  if (!/^\d+$/.test(bookingId) || Number(bookingId) <= 0) {
    throw new AppError(400, "Invalid event Id");
  }

  const bookingResult = await pool.query(
    `SELECT * FROM bookings WHERE id = $1`,
    [bookingId],
  );

  if (bookingResult.rowCount === 0) {
    throw new AppError(404, "Booking does not exist.");
  }

  const booking = bookingResult.rows[0];

  if (booking.attendee_id !== userId) {
    throw new AppError(
      403,
      "Its not your Booking. Its forbidden for you to cancel",
    );
  }

  if (booking.status === "cancelled") {
    throw new AppError(409, "Booking already cancelled");
  }

  const eventResult = await pool.query(`SELECT * FROM events WHERE id = $1`, [
    booking.event_id,
  ]);
  const event = eventResult.rows[0];

  if (new Date(event.date) < new Date()) {
    throw new AppError(
      400,
      "Booking cannot be cancelled after the event has started",
    );
  }

  const cancelledBookingResult = await pool.query(
    `UPDATE bookings SET status = 'cancelled' WHERE id = $1 RETURNING *`,
    [bookingId],
  );

  const cancelledBooking = cancelledBookingResult.rows[0];

  const new_available_seats =
    event.available_seats + cancelledBooking.tickets_booked;

  await pool.query(
    `UPDATE events 
    SET available_seats = $1, 
    updated_at = NOW()
    WHERE id = $2`,
    [new_available_seats, event.id],
  );

  return cancelledBooking;
};

const getUserBookings = async (userId: number) => {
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
    `,
    [userId],
  );

  return bookings.rows;
};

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

  const new_available_tickets = available_seats - tickets_booked;

  await pool.query(
    `UPDATE events 
    SET available_seats = $1, 
        updated_at = NOW()
    WHERE id = $2`,
    [new_available_tickets, id],
  );

  return booking.rows[0];
};

export const bookingsService = {
  cancelBooking,
  getUserBookings,
  bookEventTickets,
};
