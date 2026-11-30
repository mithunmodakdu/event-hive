import express, { Application, Request, Response } from "express";
import { authRoute } from "./modules/auth/auth.route";
import { eventsRoute } from "./modules/events/events.route";
import { globalErrorHandler } from "./middleware/error.middleware";
import { bookingsRoute } from "./modules/bookings/bookings.route";
import cors from "cors";

const app: Application = express();

app.use(cors());
app.use(express.json());

app.use("/api/v1/auth", authRoute);
app.use("/api/v1/events", eventsRoute);
app.use("/api/v1/bookings", bookingsRoute);

app.get("/", (req: Request, res: Response) => {
  res.send("Welcome to Event Hive Server");
});

app.use(globalErrorHandler);

export default app;
