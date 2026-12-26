import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {firstValueFrom} from 'rxjs';
import {TravelRepository} from '../../../application/ports/outbound/travel-repository';
import {Travel} from '../../../domain/travel/travel';

@Injectable({providedIn: 'root'})
export class TravelHttpRepository extends TravelRepository {
  constructor(private readonly http: HttpClient) {
    super();
  }

  findAll(): Promise<Travel[]> {
    return firstValueFrom(this.http.get<Travel[]>('/api/travels'));
  }
}