import dotenv from "dotenv";
import path from "path";

dotenv.config({path: path.join(process.cwd(), ".env")});

export const envConfig = {
  port: process.env.PORT,
  connection_string: process.env.DATABASE_URL
}