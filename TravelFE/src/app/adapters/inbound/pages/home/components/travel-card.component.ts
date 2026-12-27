import {Component, input} from '@angular/core';
import {RouterLink} from '@angular/router';
import {Travel} from '../../../../../domain/travel/travel';
import {TravelStatus} from '../../../../../domain/travel/get-travel-status';

@Component({
  selector: 'app-travel-card',
  standalone: true,
  imports: [RouterLink],
  styleUrl: './travel-card.component.scss',
  templateUrl: './travel-card.component.html'
})
export class TravelCardComponent {
  readonly travel = input.required<Travel>();
  readonly status = input.required<TravelStatus>();
  readonly dateRange = input.required<string>();
  readonly index = input.required<number>();
}