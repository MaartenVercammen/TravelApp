import {Travel} from '../domain/travel/travel';

export function createTravel(overrides: Partial<Travel> = {}): Travel {
  return {
    id: 'travel-1',
    name: 'A week away',
    description: 'A relaxing trip.',
    location: 'Somewhere',
    startDate: '2027-05-04',
    endDate: '2027-05-09',
    ...overrides
  };
}