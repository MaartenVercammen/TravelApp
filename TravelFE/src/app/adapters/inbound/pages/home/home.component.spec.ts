import {TestBed} from '@angular/core/testing';
import {provideRouter} from '@angular/router';
import {GetTravels} from '../../../../application/ports/inbound/get-travels';
import {Travel} from '../../../../domain/travel/travel';
import {HomeComponent} from './home.component';

describe('HomeComponent', () => {
  const kyotoTrip: Travel = {
    id: 'kyoto-1',
    name: 'Spring in Kyoto',
    description: 'Quiet lanes, tea houses, and temple gardens.',
    location: 'Kyoto, Japan',
    startDate: '2099-04-12',
    endDate: '2099-04-19'
  };
  const lisbonTrip: Travel = {
    id: 'lisbon-1',
    name: 'Lisbon by the sea',
    description: 'A few slow days in the sun.',
    location: 'Lisbon, Portugal',
    startDate: '2000-06-03',
    endDate: '2000-06-10'
  };
  let execute: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    execute = vi.fn().mockResolvedValue([kyotoTrip, lisbonTrip]);
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [
        {provide: GetTravels, useValue: {execute}},
        provideRouter([])
      ]
    }).compileComponents();
  });

  it('loads and displays travels from the use case', async () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    expect(execute).toHaveBeenCalledOnce();
    expect(page.textContent).toContain('Spring in Kyoto');
    expect(page.textContent).toContain('Lisbon by the sea');
    expect(page.textContent).toContain('Kyoto, Japan');
  });

  it('filters travels by search query', async () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const search = fixture.nativeElement.querySelector('input[type="search"]') as HTMLInputElement;
    search.value = 'kyoto';
    search.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    expect(page.textContent).toContain('Spring in Kyoto');
    expect(page.textContent).not.toContain('Lisbon by the sea');
  });

  it('filters completed and upcoming trips with the collection tabs', async () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    const pastTripsButton = page.querySelectorAll<HTMLButtonElement>('.filter-tabs button')[2];
    pastTripsButton.click();
    fixture.detectChanges();

    expect(page.textContent).toContain('Lisbon by the sea');
    expect(page.textContent).not.toContain('Spring in Kyoto');
    expect(pastTripsButton.getAttribute('aria-pressed')).toBe('true');
  });

  it('shows an empty state when the API returns no travels', async () => {
    execute.mockResolvedValueOnce([]);
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Your next story starts here.');
  });

  it('shows a retry option when the API request fails', async () => {
    execute.mockRejectedValueOnce(new Error('API unavailable'));
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain("We couldn't reach your travel journal.");
    expect(fixture.nativeElement.querySelector('button.retry-button')).toBeTruthy();
  });
});