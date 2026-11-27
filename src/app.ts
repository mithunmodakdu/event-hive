import express, { Application, Request, Response } from "express";

export const app: Application = express();

app.get("/", (req: Request, res: Response) => {
  console.log(req);
  res.send("Welcome to Event Hive Server");
});
