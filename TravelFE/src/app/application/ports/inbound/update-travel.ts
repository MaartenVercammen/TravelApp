import {Travel} from '../../../domain/travel/travel';

export abstract class UpdateTravel {
  abstract execute(travel: Travel): Promise<void>;
}