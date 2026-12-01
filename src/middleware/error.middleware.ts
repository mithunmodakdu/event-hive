import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError";
import { ZodObject } from "zod";

export const globalErrorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  let statusCode = error.statusCode || 500;
  let message = error.message || "Internal Server Error";

  if (error.name === "ZodError") {
    const errorSources: { field: string; message: string }[] = [];

    error.issues.forEach((issue: any) =>
      errorSources.push({
        field: issue.path[issue.path.length - 1],
        message: issue.message,
      }),
    );

    statusCode = 400;
    ((message = "Zod Validation Error"), (error = errorSources));
  } else if (error.code === "23505") {
    statusCode = 409;
    message = "Duplicate value. This email already registered";
  } else if (error instanceof AppError) {
    statusCode = error.statusCode;
    message = error.message;
  } else if (error instanceof Error) {
    statusCode = 500;
    message = error.message;
  }

  res.status(statusCode).json({
    success: false,
    message,
    errors: error,
  });

  next();
};

export const validateRequest = (zodSchema: ZodObject) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      req.body = await zodSchema.parseAsync(req.body);
      next();
    } catch (error) {
      next(error);
    }
  };
};
