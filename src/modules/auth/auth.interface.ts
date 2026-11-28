// export type TUserRole = "attendee" | "organizer";
export enum EUserRole {
  attendee = "attendee",
  organizer= "organizer"
}

export interface IUser {
  name: string;
  email: string;
  password: string;
  role?: EUserRole
}