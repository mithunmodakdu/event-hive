import { NextFunction, Request, Response } from "express";
import { EUserRole } from "../modules/auth/auth.interface";
import { verifyToken } from "../utils/jwt";
import { envConfig } from "../config/env";
import { pool } from "../config/db";
import { JwtPayload } from "jsonwebtoken";
import { AppError } from "../utils/AppError";

const checkAuth = (...userRoles: EUserRole[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const accessToken =
        req.headers.authorization?.split(" ")[1] || req.headers.authorization;

      if (!accessToken) {
        throw new AppError(401, "Missing, malformed, expired or invalid token");
      }

      const decodedToken = verifyToken(
        accessToken as string,
        envConfig.jwt_secret,
      ) as JwtPayload;

      const user = await pool.query(
        `
      SELECT * FROM users WHERE id = $1
    `,
        [decodedToken.id],
      );

      if (user.rowCount == 0) {
        throw new AppError(
          401,
          "You are not signed up. Please create your account.",
        );
      }

      if (!userRoles.includes(user.rows[0].role)) {
        throw new AppError(403, "Access forbidden.");
      }

      req.user = decodedToken;

      next();
    } catch (error) {
      next(error);
    }
  };
};

export default checkAuth;
