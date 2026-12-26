import {Travel} from '../../../domain/travel/travel';

export abstract class TravelRepository {
  abstract findAll(): Promise<Travel[]>;
}