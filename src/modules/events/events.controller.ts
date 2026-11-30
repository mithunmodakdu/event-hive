import { NextFunction, Request, Response } from "express";
import { eventsService } from "./events.service";
import sendResponse from "../../utils/sendResponse";

const updateEvent = async(req: Request, res: Response, next: NextFunction) =>{
 try {
    const userId = req.user?.id;
    const result = await eventsService.updateEvent(req.params.id as string, userId, req.body);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Event updated successfully",
      data: result
    })
  } catch (error) {
    next(error)
  }
}

const deleteEvent = async(req: Request, res: Response, next: NextFunction) =>{
 try {
    const userId = req.user?.id;
    await eventsService.deleteEvent(req.params.id as string, userId);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Event deleted successfully",
      data: null
    })
  } catch (error) {
    next(error)
  }
}
const getSingleEvent = async(req: Request, res: Response, next: NextFunction) =>{
 try {
    const result = await eventsService.getSingleEvent(req.params.id as string);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Event retrieved successfully",
      data: result
    })
  } catch (error) {
    next(error)
  }
}

const getAllEvents = async(req: Request, res: Response, next: NextFunction) =>{
 try {
    const result = await eventsService.getAllEvents(req.query.search as string);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Events retrieved successfully",
      data: result
    })
  } catch (error) {
    next(error)
  }
}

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
  updateEvent,
  deleteEvent,
  getSingleEvent,
  getAllEvents,
  createEvent
}