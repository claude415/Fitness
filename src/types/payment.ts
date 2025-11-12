import { IUser } from "./user"

export type IPayment = {
  transactionId:	string
  userId:	number
  paymentSubscriptionId:	number
  couponId:	number
  paymentPlatform:	string
  amount: number
  currency: string
  platformCommissionAmount: number
  trial: boolean
  billingCycleStartsAt: string
  billingCycleEndsAt: string
  note: string
  id: number
  createdAt:	string
  updatedAt:	string,
  user: IUser,
  status: string
}