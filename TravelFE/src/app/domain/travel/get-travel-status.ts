import {Travel} from './travel';

export type TravelStatus = 'planned' | 'ongoing' | 'completed';

export function getTravelStatus(travel: Pick<Travel, 'startDate' | 'endDate'>, today: string): TravelStatus {
  if (travel.endDate && travel.endDate < today) {
    return 'completed';
  }
  if (travel.startDate && travel.startDate <= today && (!travel.endDate || travel.endDate >= today)) {
    return 'ongoing';
  }
  return 'planned';
}