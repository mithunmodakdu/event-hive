import express, { Application, Request, Response } from "express";
import { authRoute } from "./modules/auth/auth.route";
import { globalErrorHandler } from "./middleware/globalErrorHandler";
import { eventsRoute } from "./modules/events/events.route";

const app: Application = express();

app.use(express.json());

app.use("/api/v1/auth", authRoute);
app.use("/api/v1/events", eventsRoute);

app.get("/", (req: Request, res: Response) => {
  res.send("Welcome to Event Hive Server");
});

app.use(globalErrorHandler);

export default app;
