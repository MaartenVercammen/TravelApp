import {Travel} from '../../../domain/travel/travel';

export abstract class GetTravel {
  abstract execute(id: string): Promise<Travel>;
}