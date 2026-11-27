import { pool } from "../../config/db";
import { envConfig } from "../../config/env";
import { IUser } from "./auth.interface";
import bcrypt from "bcryptjs";

const signUp = async(payload: IUser) => {
  const {name, email, password, role} = payload;
  const hashedPassword = await bcrypt.hash(password, envConfig.salt_round);

  const result = await pool.query(`
    INSERT INTO users(name, email, password, role)
    VALUES($1, $2, $3, COALESCE($4, 'attendee')) RETURNING id, name, email, role, created_at, updated_at
    `, [name, email, hashedPassword, role]);
  
  return result.rows[0];
  
}

export const authService = {
  signUp
}