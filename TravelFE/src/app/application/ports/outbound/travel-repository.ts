import {NewTravel, Travel} from '../../../domain/travel/travel';

export abstract class TravelRepository {
  abstract findAll(): Promise<Travel[]>;

  abstract findById(id: string): Promise<Travel>;

  abstract create(travel: NewTravel): Promise<Travel>;

  abstract update(travel: Travel): Promise<void>;
}