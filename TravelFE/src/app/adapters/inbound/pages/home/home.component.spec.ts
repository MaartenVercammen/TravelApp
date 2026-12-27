import {TestBed} from '@angular/core/testing';
import {GetTravels} from '../../../../application/ports/inbound/get-travels';
import {Travel} from '../../../../domain/travel/travel';
import {createTravel} from '../../../../testing/travel-test-util';
import {HomeComponent} from './home.component';

describe('HomeComponent logic', () => {
  const kyotoTrip: Travel = createTravel({
    id: 'kyoto-1',
    name: 'Spring in Kyoto',
    description: 'Quiet lanes, tea houses, and temple gardens.',
    location: 'Kyoto, Japan',
    startDate: '2099-04-12',
    endDate: '2099-04-19'
  });
  const lisbonTrip: Travel = createTravel({
    id: 'lisbon-1',
    name: 'Lisbon by the sea',
    description: 'A few slow days in the sun.',
    location: 'Lisbon, Portugal',
    startDate: '2000-06-03',
    endDate: '2000-06-10'
  });
  let execute: ReturnType<typeof vi.fn>;
  let component: HomeComponent;

  beforeEach(() => {
    execute = vi.fn().mockResolvedValue([kyotoTrip, lisbonTrip]);
    TestBed.configureTestingModule({
      providers: [{provide: GetTravels, useValue: {execute}}]
    });
    component = TestBed.runInInjectionContext(() => new HomeComponent());
  });

  afterEach(() => vi.useRealTimers());

  it('loads travels and clears the loading state', async () => {
    await component.loadTravels();

    expect(execute).toHaveBeenCalledOnce();
    expect(component.travels()).toEqual([kyotoTrip, lisbonTrip]);
    expect(component.loading()).toBe(false);
    expect(component.hasError()).toBe(false);
  });

  it('loads travels during initialization', () => {
    const loadTravels = vi.spyOn(component, 'loadTravels').mockResolvedValue();

    component.ngOnInit();

    expect(loadTravels).toHaveBeenCalledOnce();
  });

  it('records a failed travel load and clears the loading state', async () => {
    execute.mockRejectedValueOnce(new Error('API unavailable'));

    await component.loadTravels();

    expect(component.travels()).toEqual([]);
    expect(component.loading()).toBe(false);
    expect(component.hasError()).toBe(true);
  });

  it('filters travels by a trimmed case-insensitive query and status', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 26));
    component.travels.set([kyotoTrip, lisbonTrip]);

    component.setSearchQuery({target: {value: '  KYOTO  '}} as unknown as Event);
    expect(component.filteredTravels()).toEqual([kyotoTrip]);

    component.setSearchQuery({target: {value: ''}} as unknown as Event);
    component.setFilter('past');
    expect(component.filteredTravels()).toEqual([lisbonTrip]);
    expect(component.upcomingCount()).toBe(1);
    expect(component.pastCount()).toBe(1);
  });

  it('clears the active filter and search query', () => {
    component.setFilter('past');
    component.setSearchQuery({target: {value: 'Lisbon'}} as unknown as Event);

    component.clearFilters();

    expect(component.activeFilter()).toBe('all');
    expect(component.searchQuery()).toBe('');
  });

  it('formats complete and partial travel date ranges', () => {
    expect(component.formatDateRange({...kyotoTrip, startDate: null, endDate: null})).toBe('Dates to be decided');
    expect(component.formatDateRange({...kyotoTrip, startDate: null})).toBe('Until Apr 19, 2099');
    expect(component.formatDateRange({...kyotoTrip, endDate: null})).toBe('From Apr 12, 2099');
    expect(component.formatDateRange(kyotoTrip)).toBe('Apr 12 — Apr 19, 2099');
  });
});