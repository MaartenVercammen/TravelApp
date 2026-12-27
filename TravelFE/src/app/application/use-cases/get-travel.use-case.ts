import {TravelRepository} from '../ports/outbound/travel-repository';
import {GetTravel} from '../ports/inbound/get-travel';
import {Travel} from '../../domain/travel/travel';

export class GetTravelUseCase extends GetTravel {
  constructor(private readonly travelRepository: TravelRepository) {
    super();
  }

  execute(id: string): Promise<Travel> {
    return this.travelRepository.findById(id);
  }
}