export interface Travel {
  id: string;
  name: string;
  description: string | null;
  location: string;
  startDate: string | null;
  endDate: string | null;
}

export type NewTravel = Omit<Travel, 'id'>;