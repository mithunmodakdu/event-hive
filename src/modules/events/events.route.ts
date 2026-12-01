import { Router } from "express";
import { eventsController } from "./events.controller";
import { EUserRole } from "../auth/auth.interface";
import { createEventZodSchema, updateEventZodSchema } from "./events.validation";
import checkAuth from "../../middleware/auth.middleware";
import { validateRequest } from "../../middleware/error.middleware";

const router = Router();

router.patch(
  "/:id",
  checkAuth(EUserRole.organizer),
  validateRequest(updateEventZodSchema),
  eventsController.updateEvent
);

router.delete(
  "/:id",
  checkAuth(EUserRole.organizer),
  eventsController.deleteEvent
);

router.get(
  "/:id",
  eventsController.getSingleEvent
);

router.get(
  "/",
  eventsController.getAllEvents
);

router.post(
  "/",
  checkAuth(EUserRole.organizer),
  validateRequest(createEventZodSchema),
  eventsController.createEvent,
);

export const eventsRoute = router;
