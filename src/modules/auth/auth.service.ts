import { pool } from "../../config/db";
import { envConfig } from "../../config/env";
import { AppError } from "../../utils/AppError";
import { generateToken } from "../../utils/jwt";
import { IUser } from "./auth.interface";
import bcrypt from "bcryptjs";

const signUp = async(payload: IUser) => {
  const {name, email, password, role} = payload;
  
  const existedUser = await pool.query(
    `SELECT * FROM users WHERE email = $1`, [email]
  )

  if(existedUser.rowCount !== 0){
    throw new AppError(409, "User with this email already exists.")
  }

  const hashedPassword = await bcrypt.hash(password, envConfig.salt_round);

  const result = await pool.query(`
    INSERT INTO users(name, email, password, role)
    VALUES($1, $2, $3, COALESCE($4, 'attendee')) RETURNING id, name, email, role, created_at, updated_at
    `, [name, email, hashedPassword, role]);
  
  return result.rows[0];
  
}

const login = async(payload: Partial<IUser>) => {
  const {email, password} = payload;

  const user = await pool.query(`
    SELECT * FROM users WHERE email = $1
  `, [email]);

  if(user.rowCount === 0){
    throw new AppError(401, "Invalid email or password")
  }

  const isPasswordMatched = await bcrypt.compare(password as string, user.rows[0].password);
  
  if(!isPasswordMatched){
    throw new AppError(401, "Invalid email or password")
  }

  const jwtPayload = {
    id: user.rows[0].id,
    role: user.rows[0].role,
  }

  const accessToken = generateToken(jwtPayload, envConfig.jwt_secret, envConfig.jwt_expires_in);
  
  return {
    token: accessToken,
    user: {
      id: user.rows[0].id,
      name: user.rows[0].name,
      email: user.rows[0].email,
      role: user.rows[0].role
    }
  };
}

export const authService = {
  signUp,
  login 
}