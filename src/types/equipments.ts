export interface IEquipment {
  name: string,
  codeName?: string,
  image: string // (base64),
  id: number,
  createdAt?: string // (date-time),
  updatedAt?: string // (date-time),
}