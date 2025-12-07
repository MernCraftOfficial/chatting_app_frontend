export type UserRoles = "super_admin" | "admin" | "user" | "guest";
export type UserStatus = "active" | "busy" | "inactive";
export type Username = { firstname?: string; lastname?: String };
export type FriendStatus = "active" | "busy" | "away" | "offline";
export interface Response {
  success: boolean;
  message: string;
  data: any;
}
