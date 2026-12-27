import {NewTravel, Travel} from '../../../domain/travel/travel';

export abstract class CreateTravel {
  abstract execute(travel: NewTravel): Promise<Travel>;
}