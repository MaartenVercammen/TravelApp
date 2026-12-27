import {Travel} from '../../../domain/travel/travel';

export abstract class GetTravels {
  abstract execute(): Promise<Travel[]>;
}