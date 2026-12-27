import {GetTravels} from '../ports/inbound/get-travels';
import {TravelRepository} from '../ports/outbound/travel-repository';
import {Travel} from '../../domain/travel/travel';

export class GetTravelsUseCase extends GetTravels {
  constructor(private readonly travelRepository: TravelRepository) {
    super();
  }

  execute(): Promise<Travel[]> {
    return this.travelRepository.findAll();
  }
}