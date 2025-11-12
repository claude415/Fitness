/* eslint-disable no-unused-vars */
export interface IPaymentPlan {
  identifier: string,
  name: string,
  isActive: boolean,
  paymentPlatform: string,
  paymentType: string,
  hasTrial: boolean,
  hasIntroPrice: boolean,
  introAmount: number // (float),
  amount: number // (float),
  currency: string,
  trialDays: number,
  billingFrequency: number,
  billingPeriod: string,
  id: number,
  createdAt: string // (date-time),
  updatedAt: string // (date-time),
}

export enum PaymentPlatform {
  apple = 'apple',
  google = 'google',
  stripe = 'stripe',
  paypal = 'paypal',
  admin = 'admin'
}
export enum PaymentType {
  auto_renew = 'auto_renew',
  non_consumable = 'non_consumable', 
  consumable = 'consumable', 
  non_renewing = 'non_renewing'
}