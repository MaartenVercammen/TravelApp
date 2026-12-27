import {provideHttpClient} from '@angular/common/http';
import {HttpTestingController, provideHttpClientTesting} from '@angular/common/http/testing';
import {TestBed} from '@angular/core/testing';
import {NewTravel, Travel} from '../../../domain/travel/travel';
import {createTravel} from '../../../testing/travel-test-util';
import {TravelHttpRepository} from './travel-http.repository';

describe('TravelHttpRepository', () => {
  let repository: TravelHttpRepository;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    repository = TestBed.inject(TravelHttpRepository);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTestingController.verify());

  it('loads travels from the TravelMT API', async () => {
    const travels: Travel[] = [createTravel({
      id: 'travel-1',
      name: 'Coastal weekend',
      description: 'A few quiet days.',
      location: 'Amalfi Coast',
      startDate: '2027-05-04',
      endDate: '2027-05-09'
    })];

    const result = repository.findAll();
    const request = httpTestingController.expectOne('/api/travels');
    expect(request.request.method).toBe('GET');
    request.flush(travels);

    await expect(result).resolves.toEqual(travels);
  });

  it('loads a travel by ID from the TravelMT API', async () => {
    const travel: Travel = createTravel({
      id: 'travel-1',
      name: 'Coastal weekend',
      description: 'A few quiet days.',
      location: 'Amalfi Coast',
      startDate: '2027-05-04',
      endDate: '2027-05-09'
    });

    const result = repository.findById(travel.id);
    const request = httpTestingController.expectOne('/api/travels/travel-1');
    expect(request.request.method).toBe('GET');
    request.flush(travel);

    await expect(result).resolves.toEqual(travel);
  });

  it('creates a travel through the TravelMT API', async () => {
    const travel: NewTravel = {
      name: 'A week in Kyoto',
      description: null,
      location: 'Kyoto, Japan',
      startDate: null,
      endDate: null
    };
    const createdTravel: Travel = createTravel({...travel, id: 'travel-2'});

    const result = repository.create(travel);
    const request = httpTestingController.expectOne('/api/travels');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(travel);
    request.flush(createdTravel);

    await expect(result).resolves.toEqual(createdTravel);
  });

  it('updates a travel through the TravelMT API', async () => {
    const travel: Travel = createTravel({
      id: 'travel-1',
      name: 'Updated coastal weekend',
      description: 'A few quiet days.',
      location: 'Amalfi Coast',
      startDate: '2027-05-04',
      endDate: '2027-05-09'
    });

    const result = repository.update(travel);
    const request = httpTestingController.expectOne('/api/travels');
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual(travel);
    request.flush(null);

    await expect(result).resolves.toBeUndefined();
  });
});