import {TravelRepository} from '../ports/outbound/travel-repository';
import {UpdateTravel} from '../ports/inbound/update-travel';
import {Travel} from '../../domain/travel/travel';

export class UpdateTravelUseCase extends UpdateTravel {
  constructor(private readonly travelRepository: TravelRepository) {
    super();
  }

  execute(travel: Travel): Promise<void> {
    return this.travelRepository.update(travel);
  }
}