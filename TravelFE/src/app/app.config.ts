import {ApplicationConfig, provideBrowserGlobalErrorListeners} from '@angular/core';
import {provideHttpClient} from '@angular/common/http';
import {provideRouter} from '@angular/router';
import {GetTravels} from './application/ports/inbound/get-travels';
import {CreateTravel} from './application/ports/inbound/create-travel';
import {GetTravel} from './application/ports/inbound/get-travel';
import {UpdateTravel} from './application/ports/inbound/update-travel';
import {TravelRepository} from './application/ports/outbound/travel-repository';
import {GetTravelsUseCase} from './application/use-cases/get-travels.use-case';
import {CreateTravelUseCase} from './application/use-cases/create-travel.use-case';
import {GetTravelUseCase} from './application/use-cases/get-travel.use-case';
import {UpdateTravelUseCase} from './application/use-cases/update-travel.use-case';
import {TravelHttpRepository} from './adapters/outbound/http/travel-http.repository';
import {routes} from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    {provide: TravelRepository, useClass: TravelHttpRepository},
    {
      provide: GetTravels,
      useFactory: (repository: TravelRepository) => new GetTravelsUseCase(repository),
      deps: [TravelRepository]
    },
    {
      provide: CreateTravel,
      useFactory: (repository: TravelRepository) => new CreateTravelUseCase(repository),
      deps: [TravelRepository]
    },
    {
      provide: GetTravel,
      useFactory: (repository: TravelRepository) => new GetTravelUseCase(repository),
      deps: [TravelRepository]
    },
    {
      provide: UpdateTravel,
      useFactory: (repository: TravelRepository) => new UpdateTravelUseCase(repository),
      deps: [TravelRepository]
    }
  ]
};
