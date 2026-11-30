import { pool } from "../../config/db";
import { AppError } from "../../utils/AppError";
import { IEvent } from "./events.interface";

const updateEvent = async (eventId: string, userId: string, payload: Partial<IEvent> ) => {
  
  if(!/^\d+$/.test(eventId) || Number(eventId) <= 0){
    throw new AppError(400, "Invalid event Id")
  }

  const eventResult = await pool.query(
    `
    SELECT * FROM events
    WHERE events.id = $1
    `,
    [eventId]
  );

  if(eventResult.rowCount === 0){
    throw new AppError(404, "Event Not Found")
  }

  const event = eventResult.rows[0];
 
  if(event.organizer_id !== userId){
    throw new AppError(403, "You are not the owner of the event. So its forbidden for you to update")
  }

  if(!payload){
    throw new AppError(400, "There is nothing to update");
  }

  const fields = Object.keys(payload);

  if(fields.length === 0){
     throw new AppError(400, "At least one field is required");
  }

  const allowedFields = [
      "title",
      "description",
      "category",
      "date",
      "location",
      "total_seats",
      "price"
  ];

  const invalidFields = fields.filter((field) => !allowedFields.includes(field));
  
  if(invalidFields.length > 0){
    throw new AppError(400, "Invalid update fields")
  }

  const updateFields = [];
  const values = [];

  // total_seats field
  if(payload.total_seats !== undefined){
    const soldResult = await pool.query(
      `
      SELECT COALESCE(SUM(tickets_booked), 0) AS sold
      FROM bookings
      WHERE event_id = $1 
      AND status = 'confirmed'
      `, [event.id]
    ) 
    
    const sold = Number(soldResult.rows[0].sold);

    if(payload.total_seats < sold){
      throw new AppError(400, `Total seats cannot be less than tickets already sold ${sold}`)
    }

    values.push(payload.total_seats);
    updateFields.push(`total_seats = $${values.length}`);

    values.push(payload.total_seats - sold);
    updateFields.push(`available_seats = $${values.length}`);
  }

  // otherFields
  const otherFields = [
      "title",
      "description",
      "category",
      "date",
      "location",
      "price"
  ] as const;

  for(const field of otherFields){
    if(payload[field] !== undefined){
      values.push(payload[field]);
      updateFields.push(`${field} = $${values.length}`)
    }
  }

  // updated_at field
  updateFields.push(`updated_at = NOW()`)

  const updateQuery = `UPDATE events
    SET ${updateFields.join(", ")}
    WHERE id = ${eventId}
    RETURNING *
  `;

  const result = await pool.query(updateQuery, values);

  return result.rows[0];

};

const deleteEvent = async (eventId: string, userId: string) => {
  
  const eventResult = await pool.query(
    `SELECT * FROM events WHERE id = $1`, [eventId]
  )
  
  if(eventResult.rowCount === 0){
    throw new AppError(400, "Event does not exist")
  }
  const event = eventResult.rows[0];

  if(event.organizer_id !== userId){
    throw new AppError(403, "You are not owner of the event. So its forbidden to delete.")
  }

  const confirmedBookingResult = await pool.query(
    `SELECT * FROM bookings
    WHERE event_id = $1 AND status = 'confirmed'
    `, [event.id]
  )
  
  if(confirmedBookingResult.rowCount !== 0){
    throw new AppError(400, "Event has confirmed bookings. So can not delete it")
  }

  await pool.query(
    `DELETE FROM events WHERE id = $1`, [eventId]
  )
};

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
  updateEvent,
  deleteEvent,
  getSingleEvent,
  getAllEvents,
  createEvent,
};
