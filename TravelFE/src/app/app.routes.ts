import {Routes} from '@angular/router';
import {HomeComponent} from './adapters/inbound/pages/home/home.component';
import {AddTravelComponent} from './adapters/inbound/pages/add-travel/add-travel.component';

export const routes: Routes = [
  {path: '', component: HomeComponent},
  {path: 'travels/new', component: AddTravelComponent},
  {path: 'travels/:id/edit', component: AddTravelComponent},
  {path: '**', redirectTo: ''}
];
