import { NextFunction, Request, Response } from "express";
import { bookingsService } from "./bookings.service";
import sendResponse from "../../utils/sendResponse";

const cancelBooking = async(req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.id;
    const bookingId = req.params.id;

    const result = await bookingsService.cancelBooking(bookingId as string, userId);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Booking cancelled successfully",
      data: result
    })
  } catch (error) {
    next(error)
  }
}

const getUserBookings = async(req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.id;

    const result = await bookingsService.getUserBookings(userId);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Bookings retrieved successfully",
      data: result
    })
  } catch (error) {
    next(error)
  }
}

const bookEventTickets = async(req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.id;

    const result = await bookingsService.bookEventTickets(userId, req.body);

    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Tickets booked successfully",
      data: result
    })
  } catch (error) {
    next(error)
  }
}

export const bookingsController = {
  cancelBooking,
  getUserBookings,
  bookEventTickets
}