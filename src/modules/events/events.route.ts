import { Router } from "express";
import { eventsController } from "./events.controller";
import checkAuth from "../../middleware/checkAuth";
import { EUserRole } from "../auth/auth.interface";


const router = Router();

router.post("/", checkAuth(EUserRole.organizer), eventsController.createEvent);

export const eventsRoute = router;