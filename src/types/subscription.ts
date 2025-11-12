export type IPaymentSubscription = {
  identifier:	string
  userId: number
  paymentPlanId: number
  paymentPlatform: string
  autoRenewStatus: boolean
  status: string
  expiresAt:string
  trial: boolean
  offerId: number
  redeemAt: string
  couponId: number
  accountHold: boolean
  paused: boolean
  cancelledAt: string
  revokedAt: string
  id: number
  createdAt: string
  updatedAt: string
}
/* eslint-disable no-unused-vars */
export enum SubscriptionStatus { 
  auto_renew = 'auto_renew', 
  expired = 'expired',
  billing_retry = 'billing_retry', 
  billing_grace_period = 'billing_grace_period', 
  revoked = 'revoked', 
  paused = 'paused'
}