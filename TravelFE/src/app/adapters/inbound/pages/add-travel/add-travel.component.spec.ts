import {TestBed} from '@angular/core/testing';
import {provideRouter, Router} from '@angular/router';
import {CreateTravel} from '../../../../application/ports/inbound/create-travel';
import {AddTravelComponent} from './add-travel.component';

describe('AddTravelComponent', () => {
  let execute: ReturnType<typeof vi.fn>;
  let router: Router;

  beforeEach(async () => {
    execute = vi.fn().mockResolvedValue({id: 'travel-1'});
    await TestBed.configureTestingModule({
      imports: [AddTravelComponent],
      providers: [
        {provide: CreateTravel, useValue: {execute}},
        provideRouter([])
      ]
    }).compileComponents();
    router = TestBed.inject(Router);
  });

  it('creates a travel plan and returns to the list', async () => {
    const navigateByUrl = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
    const fixture = TestBed.createComponent(AddTravelComponent);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    const form = page.querySelector('form') as HTMLFormElement;
    (page.querySelector('[name="name"]') as HTMLInputElement).value = 'A week in Kyoto';
    (page.querySelector('[name="location"]') as HTMLInputElement).value = 'Kyoto, Japan';
    (page.querySelector('[name="description"]') as HTMLTextAreaElement).value = 'Temple walks';
    (page.querySelector('[name="startDate"]') as HTMLInputElement).value = '2027-04-12';
    (page.querySelector('[name="endDate"]') as HTMLInputElement).value = '2027-04-19';

    form.dispatchEvent(new Event('submit', {bubbles: true, cancelable: true}));
    await fixture.whenStable();

    expect(execute).toHaveBeenCalledWith({
      name: 'A week in Kyoto',
      location: 'Kyoto, Japan',
      description: 'Temple walks',
      startDate: '2027-04-12',
      endDate: '2027-04-19'
    });
    expect(navigateByUrl).toHaveBeenCalledWith('/');
  });

  it('rejects a return date before the departure date', async () => {
    const fixture = TestBed.createComponent(AddTravelComponent);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    (page.querySelector('[name="name"]') as HTMLInputElement).value = 'A week in Kyoto';
    (page.querySelector('[name="location"]') as HTMLInputElement).value = 'Kyoto, Japan';
    (page.querySelector('[name="startDate"]') as HTMLInputElement).value = '2027-04-19';
    (page.querySelector('[name="endDate"]') as HTMLInputElement).value = '2027-04-12';
    page.querySelector('form')!.dispatchEvent(new Event('submit', {bubbles: true, cancelable: true}));
    fixture.detectChanges();

    expect(execute).not.toHaveBeenCalled();
    expect(page.textContent).toContain('The return date must be on or after the departure date.');
  });
});
