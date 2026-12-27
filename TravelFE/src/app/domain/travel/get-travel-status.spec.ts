import {getTravelStatus} from './get-travel-status';
import {createTravel} from '../../testing/travel-test-util';

describe('getTravelStatus', () => {
  const today = '2026-12-26';
  const travel = createTravel({
    id: 'trip-1',
    name: 'A trip',
    description: null,
    location: 'Somewhere',
    startDate: '2026-12-27',
    endDate: '2027-01-02'
  });

  it('marks a travel before its start date as planned', () => {
    expect(getTravelStatus(travel, today)).toBe('planned');
  });

  it('marks a travel as ongoing on its start date', () => {
    expect(getTravelStatus({...travel, startDate: today}, today)).toBe('ongoing');
  });

  it('marks a travel as ongoing on its end date', () => {
    expect(getTravelStatus({...travel, startDate: '2026-12-20', endDate: today}, today)).toBe('ongoing');
  });

  it('marks a travel after its end date as completed', () => {
    expect(getTravelStatus({...travel, startDate: '2026-12-20', endDate: '2026-12-25'}, today)).toBe('completed');
  });

  it('marks a travel with no dates as planned', () => {
    expect(getTravelStatus({...travel, startDate: null, endDate: null}, today)).toBe('planned');
  });

  it('uses the end date when the start date is missing', () => {
    expect(getTravelStatus({...travel, startDate: null, endDate: '2026-12-25'}, today)).toBe('completed');
    expect(getTravelStatus({...travel, startDate: null, endDate: '2026-12-27'}, today)).toBe('planned');
  });

  it('treats a travel without an end date as ongoing from its start date', () => {
    expect(getTravelStatus({...travel, startDate: '2026-12-25', endDate: null}, today)).toBe('ongoing');
  });
});