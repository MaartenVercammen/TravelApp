import {AddTravelComponent} from './adapters/inbound/pages/add-travel/add-travel.component';
import {HomeComponent} from './adapters/inbound/pages/home/home.component';
import {routes} from './app.routes';

describe('application routes', () => {
  it('routes the root path to the travel list', () => {
    expect(routes.find(route => route.path === '')?.component).toBe(HomeComponent);
  });

  it('routes new and existing travel paths to the travel form', () => {
    expect(routes.find(route => route.path === 'travels/new')?.component).toBe(AddTravelComponent);
    expect(routes.find(route => route.path === 'travels/:id/edit')?.component).toBe(AddTravelComponent);
  });

  it('redirects unknown paths to the root path', () => {
    expect(routes.find(route => route.path === '**')?.redirectTo).toBe('');
  });
});
