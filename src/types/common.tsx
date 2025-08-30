export type UserRoles = "SUPER_ADMIN" | "ADMIN" | "USER" | "GUEST";
export type UserStatus = "ACTIVE" | "BUSY" | "INACTIVE";
export type Username = { firstname?: string; lastname?: String };
export type FriendStatus = "ACTIVE" | "BUSY" | "AWAY" | "OFFLINE";
export interface Response {
  success: boolean;
  message: string;
  data: any;
}
