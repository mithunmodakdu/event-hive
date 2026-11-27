import { NextFunction, Request, Response } from "express";
import { authService } from "./auth.service";
import sendResponse from "../../utils/sendResponse";

const signUp = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.signUp(req.body);

    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "User registered successfully",
      data: result,
    });
  } catch (error: any) {
    next(error);
  }
};

const login = async(req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.login(req.body);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Login successful",
      data: result
    })
  } catch (error) {
    console.log(error)
    next(error)
  }
}

export const authController = {
  signUp,
  login
};
