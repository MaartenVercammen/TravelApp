import {TestBed} from '@angular/core/testing';
import {provideRouter} from '@angular/router';
import {Travel} from '../../../../../domain/travel/travel';
import {createTravel} from '../../../../../testing/travel-test-util';
import {TravelCardComponent} from './travel-card.component';

describe('TravelCardComponent logic', () => {
  it('exposes the provided travel card inputs', () => {
    const travel: Travel = createTravel({
      id: 'kyoto-1',
      name: 'Spring in Kyoto',
      description: 'Quiet lanes and temple gardens.',
      location: 'Kyoto, Japan',
      startDate: '2027-04-12',
      endDate: '2027-04-19'
    });
    const fixture = TestBed.configureTestingModule({
      imports: [TravelCardComponent],
      providers: [provideRouter([])]
    }).createComponent(TravelCardComponent);

    fixture.componentRef.setInput('travel', travel);
    fixture.componentRef.setInput('status', 'planned');
    fixture.componentRef.setInput('dateRange', 'Apr 12 — Apr 19, 2027');
    fixture.componentRef.setInput('index', 2);
    fixture.detectChanges();

    expect(fixture.componentInstance.travel()).toEqual(travel);
    expect(fixture.componentInstance.status()).toBe('planned');
    expect(fixture.componentInstance.dateRange()).toBe('Apr 12 — Apr 19, 2027');
    expect(fixture.componentInstance.index()).toBe(2);
  });
});