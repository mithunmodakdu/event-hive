import { pool } from "../../config/db";
import { IEvent } from "./events.interface";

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
  createEvent,
};
