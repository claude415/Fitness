export interface Challenge {
  id: string;
  name: string;
  body: string;
  plannerType: string;
  status: 'draft' | 'published' | 'archived';
  duration: number;
  durationUnit: 'day' | 'week' | 'month';
  enrolmentStartDate: string;
  enrolmentEndDate: string;
  startDate: string;
  imageUrls?: {
    small?: string;
    medium?: string;
    large?: string;
    original?: string;
  };
  tags?: Array<{
    id: string;
    name: string;
  }>;
  tagIds?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ChallengeFormData {
  name: string;
  body: string;
  plannerType: string;
  status?: 'draft' | 'published';
  duration: number;
  durationUnit: 'day' | 'week' | 'month';
  enrolmentStartDate: string;
  enrolmentEndDate: string;
  startDate: string;
  image?: File;
  tagIds?: string[];
}
