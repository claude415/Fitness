export type IUserActivity = {
  id: number;
  userId: number;
  visitId: string;
  name: string;
  properties: {
    params: Record<string, any>;
    method: string;
    response: string;
    url: string;
  },
  time: string;
}