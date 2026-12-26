import {CreateTravel} from '../ports/inbound/create-travel';
import {TravelRepository} from '../ports/outbound/travel-repository';
import {NewTravel, Travel} from '../../domain/travel/travel';

export class CreateTravelUseCase extends CreateTravel {
  constructor(private readonly travelRepository: TravelRepository) {
    super();
  }

  execute(travel: NewTravel): Promise<Travel> {
    return this.travelRepository.create(travel);
  }
}