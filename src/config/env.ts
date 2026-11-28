import dotenv from "dotenv";
import path from "path";

dotenv.config({path: path.join(process.cwd(), ".env")});

export const envConfig = {
  port: process.env.PORT,
  connection_string: process.env.DATABASE_URL,
  salt_round: Number(process.env.SALT_ROUND),
  jwt_secret: process.env.JWT_SECRET as string,
  jwt_expires_in: process.env.JWT_EXPIRES_IN as string,
}