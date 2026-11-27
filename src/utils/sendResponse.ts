import { Response } from "express";

interface IResData<T> {
  statusCode: number;
  success: boolean;
  message: string;
  data?: T
}

const sendResponse = <T>(res: Response, resData: IResData<T>) =>{
  const {statusCode, success, message, data} = resData;

  res.status(statusCode).json({
    success,
    message,
    data
  })
}

export default sendResponse;