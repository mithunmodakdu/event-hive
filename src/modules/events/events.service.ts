import { IEvent } from "./events.interface";

const createEvent = async(payload: IEvent) =>{
  console.log(payload)
}

export const eventsService = {
  createEvent
}