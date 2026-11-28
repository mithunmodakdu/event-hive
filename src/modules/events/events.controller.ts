import { NextFunction, Request, Response } from "express";
import { eventsService } from "./events.service";
import sendResponse from "../../utils/sendResponse";

const createEvent = async(req: Request, res: Response, next: NextFunction) => {
  try {
    const payload = {
      ...req.body,
      available_seats: req.body.total_seats,
      organizer_id: req.user?.id
    }
    const result = await eventsService.createEvent(payload);
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Event created successfully",
      data: result
    })
  } catch (error) {
    next(error)
  }
}

export const eventsController = {
  createEvent
}