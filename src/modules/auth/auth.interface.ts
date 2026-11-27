export type TUserRole = "attendee" | "organizer";

export interface IUser {
  name: string;
  email: string;
  password: string;
  role?: TUserRole
}