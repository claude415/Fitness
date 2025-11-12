/* eslint-disable no-unused-vars */
export enum UserStatus {
  ACTIVE,
  LEAD,
  FREETRIAL,
  CANCELING,
  CANCELLED
}

export type IUser = {
  id: number
  firstName:	string
  lastName:	string
  email:	string
  dob:	string
  lastVisitAt:	string
  createdAt:	string
  updatedAt:	string
  timezone:	string
  subscriptionStatus: UserStatus
}
