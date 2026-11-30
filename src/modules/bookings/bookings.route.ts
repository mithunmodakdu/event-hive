import { Router } from "express";
import { bookingsController } from "./bookings.controller";
import checkAuth from "../../middleware/auth.middleware";
import { EUserRole } from "../auth/auth.interface";

const router = Router();

router.patch(
  "/:id/cancel",
  checkAuth(EUserRole.attendee, EUserRole.organizer),
  bookingsController.cancelBooking
)

router.get(
  "/",
  checkAuth(EUserRole.attendee, EUserRole.organizer),
  bookingsController.getUserBookings
);

router.post(
  "/",
  checkAuth(EUserRole.attendee, EUserRole.organizer),
  bookingsController.bookEventTickets,
);

export const bookingsRoute = router;
