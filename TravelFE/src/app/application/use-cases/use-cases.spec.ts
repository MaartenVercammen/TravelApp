import {NewTravel, Travel} from '../../domain/travel/travel';
import {createTravel} from '../../testing/travel-test-util';
import {TravelRepository} from '../ports/outbound/travel-repository';
import {CreateTravelUseCase} from './create-travel.use-case';
import {GetTravelUseCase} from './get-travel.use-case';
import {GetTravelsUseCase} from './get-travels.use-case';
import {UpdateTravelUseCase} from './update-travel.use-case';

describe('Travel use cases', () => {
  const travel: Travel = createTravel();
  const travels: Travel[] = [travel];
  const newTravel: NewTravel = {
    name: 'A week in Kyoto',
    description: 'Temple walks.',
    location: 'Kyoto, Japan',
    startDate: '2027-04-12',
    endDate: '2027-04-19'
  };
  let travelRepository: TravelRepository;

  beforeEach(() => {
    travelRepository = {
      findAll: vi.fn().mockResolvedValue(travels),
      findById: vi.fn().mockResolvedValue(travel),
      create: vi.fn().mockResolvedValue(travel),
      update: vi.fn().mockResolvedValue(undefined)
    };
  });

  it('gets all travels from the repository', async () => {
    const useCase = new GetTravelsUseCase(travelRepository);

    await expect(useCase.execute()).resolves.toEqual(travels);
    expect(travelRepository.findAll).toHaveBeenCalledOnce();
  });

  it('gets one travel by ID from the repository', async () => {
    const useCase = new GetTravelUseCase(travelRepository);

    await expect(useCase.execute(travel.id)).resolves.toEqual(travel);
    expect(travelRepository.findById).toHaveBeenCalledWith(travel.id);
  });

  it('creates a travel through the repository', async () => {
    const useCase = new CreateTravelUseCase(travelRepository);

    await expect(useCase.execute(newTravel)).resolves.toEqual(travel);
    expect(travelRepository.create).toHaveBeenCalledWith(newTravel);
  });

  it('updates a travel through the repository', async () => {
    const useCase = new UpdateTravelUseCase(travelRepository);

    await expect(useCase.execute(travel)).resolves.toBeUndefined();
    expect(travelRepository.update).toHaveBeenCalledWith(travel);
  });
});