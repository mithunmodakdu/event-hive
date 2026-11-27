import { Pool } from "pg";
import { envConfig } from "./env";

export const pool = new Pool({
  connectionString: envConfig.connection_string
});

export const initDB = async() => {
  try {
    await pool.query(``);
    console.log("Database connected successfully.")
  } catch (error) {
    console.error(error)
  }
}