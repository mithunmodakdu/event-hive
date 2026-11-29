import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError";
import { ZodObject } from "zod";
import path from 'path';

export const globalErrorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  
  let statusCode = error.statusCode || 500;
  let message = error.message || "Internal Server Error";

  if (error instanceof AppError) {
    statusCode = error.statusCode;
    message = error.message;
  } else if (error instanceof Error) {
    message = error.message;
  }

  if (error.code === "23505") {
    statusCode = 409;
    message = "Duplicate value. This email already registered";
  } else if (error.code === "23503") {
    statusCode = 400;
    message = "Invalid reference. Related resource does not exist.";
  } else if (error.code === "23502") {
    statusCode = 400;
    message = "Required field cannot be null.";
  } else if (error.code === "22P02") {
    statusCode = 400;
    message = "Invalid input format.";
  } else if (error.code === "23514") {
    statusCode = 400;
    message = "Input violates a database constraint.";
  }

  console.log(message)
  res.status(statusCode).json({
    success: false,
    message,
    error,
  });

  next();
};

export const validateRequest = (zodSchema: ZodObject) => {
  return async(req: Request, res: Response, next: NextFunction) => {
    try {
      req.body = await zodSchema.parseAsync(req.body);
      next();
    } catch (error) {
      next(error);
    }
  }
}
