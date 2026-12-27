import {TestBed} from '@angular/core/testing';
import {ActivatedRoute, provideRouter, Router} from '@angular/router';
import {CreateTravel} from '../../../../application/ports/inbound/create-travel';
import {GetTravel} from '../../../../application/ports/inbound/get-travel';
import {UpdateTravel} from '../../../../application/ports/inbound/update-travel';
import {AddTravelComponent} from './add-travel.component';

describe('AddTravelComponent', () => {
  let createTravel: ReturnType<typeof vi.fn>;
  let getTravel: ReturnType<typeof vi.fn>;
  let updateTravel: ReturnType<typeof vi.fn>;
  let travelId: string | null;
  let router: Router;

  beforeEach(async () => {
    travelId = null;
    createTravel = vi.fn().mockResolvedValue({id: 'travel-1'});
    getTravel = vi.fn().mockResolvedValue({
      id: 'travel-1',
      name: 'Coastal weekend',
      description: 'A few quiet days.',
      location: 'Amalfi Coast',
      startDate: '2027-05-04',
      endDate: '2027-05-09'
    });
    updateTravel = vi.fn().mockResolvedValue(undefined);
    await TestBed.configureTestingModule({
      imports: [AddTravelComponent],
      providers: [
        {provide: CreateTravel, useValue: {execute: createTravel}},
        {provide: GetTravel, useValue: {execute: getTravel}},
        {provide: UpdateTravel, useValue: {execute: updateTravel}},
        provideRouter([]),
        {provide: ActivatedRoute, useValue: {snapshot: {paramMap: {get: () => travelId}}}}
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

    expect(createTravel).toHaveBeenCalledWith({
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

    expect(createTravel).not.toHaveBeenCalled();
    expect(page.textContent).toContain('The return date must be on or after the departure date.');
  });

  it('loads an existing travel and updates it', async () => {
    travelId = 'travel-1';
    const navigateByUrl = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
    const fixture = TestBed.createComponent(AddTravelComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    expect(getTravel).toHaveBeenCalledWith('travel-1');
    expect((page.querySelector('[name="name"]') as HTMLInputElement).value).toBe('Coastal weekend');
    expect((page.querySelector('[name="location"]') as HTMLInputElement).value).toBe('Amalfi Coast');
    expect((page.querySelector('[name="description"]') as HTMLTextAreaElement).value).toBe('A few quiet days.');

    (page.querySelector('[name="name"]') as HTMLInputElement).value = 'Updated weekend';
    page.querySelector('form')!.dispatchEvent(new Event('submit', {bubbles: true, cancelable: true}));
    await fixture.whenStable();

    expect(updateTravel).toHaveBeenCalledWith({
      id: 'travel-1',
      name: 'Updated weekend',
      location: 'Amalfi Coast',
      description: 'A few quiet days.',
      startDate: '2027-05-04',
      endDate: '2027-05-09'
    });
    expect(createTravel).not.toHaveBeenCalled();
    expect(navigateByUrl).toHaveBeenCalledWith('/');
  });
});
