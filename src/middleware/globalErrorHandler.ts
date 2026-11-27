import { NextFunction, Request, Response } from "express";

export const globalErrorHandler = (error: any, req: Request, res: Response, next: NextFunction) => {
  console.log(error)
  if(error.code === '23505'){
     return res.status(409).json({
      success: false,
      message: "Your email already registered",
      error
    })
  }

  if(error.code === '23502'){
     res.status(400).json({
      success: false,
      message: "Validation failure",
      error
    })
  }

  next();
}