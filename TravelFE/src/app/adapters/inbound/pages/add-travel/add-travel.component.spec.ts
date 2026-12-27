import {TestBed} from '@angular/core/testing';
import {ActivatedRoute, Router} from '@angular/router';
import {CreateTravel} from '../../../../application/ports/inbound/create-travel';
import {GetTravel} from '../../../../application/ports/inbound/get-travel';
import {UpdateTravel} from '../../../../application/ports/inbound/update-travel';
import {createTravel as createTravelFixture} from '../../../../testing/travel-test-util';
import {AddTravelComponent} from './add-travel.component';

describe('AddTravelComponent logic', () => {
  let createTravel: ReturnType<typeof vi.fn>;
  let getTravel: ReturnType<typeof vi.fn>;
  let updateTravel: ReturnType<typeof vi.fn>;
  let navigateByUrl: ReturnType<typeof vi.fn>;
  let travelId: string | null;
  let component: AddTravelComponent;

  beforeEach(() => {
    travelId = null;
    createTravel = vi.fn().mockResolvedValue({id: 'travel-1'});
    getTravel = vi.fn().mockResolvedValue(createTravelFixture({
      id: 'travel-1',
      name: 'Coastal weekend',
      description: 'A few quiet days.',
      location: 'Amalfi Coast',
      startDate: '2027-05-04',
      endDate: '2027-05-09'
    }));
    updateTravel = vi.fn().mockResolvedValue(undefined);
    navigateByUrl = vi.fn().mockResolvedValue(true);
    TestBed.configureTestingModule({
      providers: [
        {provide: CreateTravel, useValue: {execute: createTravel}},
        {provide: GetTravel, useValue: {execute: getTravel}},
        {provide: UpdateTravel, useValue: {execute: updateTravel}},
        {provide: Router, useValue: {navigateByUrl}},
        {provide: ActivatedRoute, useValue: {snapshot: {paramMap: {get: () => travelId}}}}
      ]
    });
    component = TestBed.runInInjectionContext(() => new AddTravelComponent());
  });

  it('creates a travel with normalized values and navigates to the list', async () => {
    const form = createForm({
      name: '  A week in Kyoto  ',
      location: ' Kyoto, Japan ',
      description: ' Temple walks ',
      startDate: '2027-04-12',
      endDate: '2027-04-19'
    });
    const event = createSubmitEvent(form);

    await component.submitTravel(event);

    expect(event.preventDefault).toHaveBeenCalledOnce();
    expect(createTravel).toHaveBeenCalledWith({
      name: 'A week in Kyoto',
      location: 'Kyoto, Japan',
      description: 'Temple walks',
      startDate: '2027-04-12',
      endDate: '2027-04-19'
    });
    expect(navigateByUrl).toHaveBeenCalledWith('/');
    expect(component.saving()).toBe(false);
  });

  it('rejects a return date before the departure date', async () => {
    const form = createForm({
      name: 'A week in Kyoto',
      location: 'Kyoto, Japan',
      startDate: '2027-04-19',
      endDate: '2027-04-12'
    });

    await component.submitTravel(createSubmitEvent(form));

    expect(createTravel).not.toHaveBeenCalled();
    expect(component.errorMessage()).toBe('The return date must be on or after the departure date.');
  });

  it('loads an existing travel into component state', async () => {
    await component.loadTravel('travel-1');

    expect(getTravel).toHaveBeenCalledWith('travel-1');
    expect(component.name()).toBe('Coastal weekend');
    expect(component.location()).toBe('Amalfi Coast');
    expect(component.description()).toBe('A few quiet days.');
    expect(component.startDate()).toBe('2027-05-04');
    expect(component.endDate()).toBe('2027-05-09');
    expect(component.loadingTravel()).toBe(false);
  });

  it('loads the travel identified by the route during initialization', () => {
    travelId = 'travel-1';
    const loadTravel = vi.spyOn(component, 'loadTravel').mockResolvedValue();

    component.ngOnInit();

    expect(component.travelId()).toBe('travel-1');
    expect(loadTravel).toHaveBeenCalledOnce();
    expect(loadTravel).toHaveBeenCalledWith('travel-1');
  });

  it('records an error when loading an existing travel fails', async () => {
    getTravel.mockRejectedValueOnce(new Error('API unavailable'));

    await component.loadTravel('travel-1');

    expect(component.travelLoadError()).toBe(true);
    expect(component.errorMessage()).toBe("We couldn't load this travel plan. Please try again.");
    expect(component.loadingTravel()).toBe(false);
  });

  it('retries a failed travel load', async () => {
    getTravel.mockRejectedValueOnce(new Error('API unavailable'));
    getTravel.mockResolvedValueOnce(createTravelFixture({name: 'Recovered weekend'}));
    component.travelId.set('travel-1');
    await component.loadTravel('travel-1');

    component.retryLoadTravel();
    await vi.waitFor(() => expect(component.name()).toBe('Recovered weekend'));

    expect(getTravel).toHaveBeenCalledTimes(2);
    expect(component.travelLoadError()).toBe(false);
    expect(component.loadingTravel()).toBe(false);
  });

  it('updates an existing travel instead of creating one', async () => {
    component.travelId.set('travel-1');
    const form = createForm({
      name: 'Updated weekend',
      location: 'Amalfi Coast',
      description: 'A few quiet days.',
      startDate: '2027-05-04',
      endDate: '2027-05-09'
    });

    await component.submitTravel(createSubmitEvent(form));

    expect(updateTravel).toHaveBeenCalledWith(createTravelFixture({
      id: 'travel-1',
      name: 'Updated weekend',
      location: 'Amalfi Coast',
      description: 'A few quiet days.',
      startDate: '2027-05-04',
      endDate: '2027-05-09'
    }));
    expect(createTravel).not.toHaveBeenCalled();
    expect(navigateByUrl).toHaveBeenCalledWith('/');
  });

  it('records an error when creating a travel fails', async () => {
    createTravel.mockRejectedValueOnce(new Error('API unavailable'));

    await component.submitTravel(createSubmitEvent(createForm({
      name: 'A week in Kyoto',
      location: 'Kyoto, Japan',
      startDate: '2027-04-12',
      endDate: '2027-04-19'
    })));

    expect(component.errorMessage()).toBe("We couldn't save your travel plan. Please try again.");
    expect(component.saving()).toBe(false);
    expect(navigateByUrl).not.toHaveBeenCalled();
  });

  it('records an error when updating a travel fails', async () => {
    updateTravel.mockRejectedValueOnce(new Error('API unavailable'));
    component.travelId.set('travel-1');

    await component.submitTravel(createSubmitEvent(createForm({
      name: 'Updated weekend',
      location: 'Amalfi Coast',
      startDate: '2027-05-04',
      endDate: '2027-05-09'
    })));

    expect(component.errorMessage()).toBe("We couldn't update your travel plan. Please try again.");
    expect(component.saving()).toBe(false);
    expect(navigateByUrl).not.toHaveBeenCalled();
  });

  it.each(['saving', 'loadingTravel', 'travelLoadError'] as const)('does not submit when %s is true', async state => {
    component[state].set(true);

    await component.submitTravel(createSubmitEvent(createForm({
      name: 'A week in Kyoto',
      location: 'Kyoto, Japan',
      startDate: '2027-04-12',
      endDate: '2027-04-19'
    })));

    expect(createTravel).not.toHaveBeenCalled();
    expect(updateTravel).not.toHaveBeenCalled();
    expect(navigateByUrl).not.toHaveBeenCalled();
  });
});

function createForm(values: Record<string, string>): HTMLFormElement {
  const form = document.createElement('form');
  for (const [name, value] of Object.entries(values)) {
    const input = document.createElement(name === 'description' ? 'textarea' : 'input');
    input.name = name;
    input.value = value;
    form.append(input);
  }
  form.reportValidity = () => true;
  return form;
}

function createSubmitEvent(form: HTMLFormElement): SubmitEvent {
  return {preventDefault: vi.fn(), currentTarget: form} as unknown as SubmitEvent;
}
