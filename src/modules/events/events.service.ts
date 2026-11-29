import { pool } from "../../config/db";
import { AppError } from "../../utils/AppError";
import { IEvent } from "./events.interface";

const getSingleEvent = async (eventId: string) => {
  
  if(!/^\d+$/.test(eventId) || Number(eventId) <= 0){
    throw new AppError(400, "Invalid event Id")
  }

  const event = await pool.query(
    `
    SELECT 
      events.*,
      json_build_object(
        'id', users.id,
        'name', users.name,
        'email', users.email 
      ) AS organizer
    FROM events
    INNER JOIN users ON events.organizer_id = users.id 
    WHERE events.id = $1
    `,
    [eventId],
  );

  if(event.rowCount === 0){
    throw new AppError(404, "Event Not Found")
  }

  return event.rows[0];
};

const getAllEvents = async (search?: string) => {
  let query = `SELECT * FROM events `;
  const searchValue = [];

  if (search) {
    query += `WHERE title ILIKE $1 OR description ILIKE $1 `;

    searchValue.push(`%${search}%`);
  }

  query += `ORDER BY created_at DESC`;

  const events = await pool.query(query, searchValue);

  return events.rows;
};

const createEvent = async (payload: IEvent) => {
  const {
    title,
    description,
    category,
    date,
    location,
    total_seats,
    available_seats,
    price,
    organizer_id,
  } = payload;

  const event = await pool.query(
    `
    INSERT INTO events(
    title, 
    description, 
    category, 
    date, 
    location, 
    total_seats, 
    available_seats, 
    price, 
    organizer_id)
    VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *
    `,
    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      available_seats,
      price,
      organizer_id,
    ],
  );

  return event.rows[0];
};

export const eventsService = {
  getSingleEvent,
  getAllEvents,
  createEvent,
};
