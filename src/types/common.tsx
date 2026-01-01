export type UserRoles = "super_admin" | "admin" | "user" | "guest";
export type UserStatus = "active" | "busy" | "away" | "offline";
export type Username = { firstname?: string; lastname?: String };
export type FriendStatus = UserStatus;
export interface Response {
  success: boolean;
  message: string;
  data: any;
}
