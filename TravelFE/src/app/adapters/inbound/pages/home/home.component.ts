import {Component, computed, inject, OnInit, signal} from '@angular/core';
import {GetTravels} from '../../../../application/ports/inbound/get-travels';
import {Travel} from '../../../../domain/travel/travel';
import {getTravelStatus, TravelStatus} from '../../../../domain/travel/get-travel-status';
import {TravelCardComponent} from './components/travel-card.component';
import {RouterLink} from '@angular/router';

type TravelFilter = 'all' | 'upcoming' | 'past';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [TravelCardComponent, RouterLink],
  styleUrl: './home.component.scss',
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  readonly travels = signal<Travel[]>([]);
  readonly loading = signal(true);
  readonly hasError = signal(false);
  readonly searchQuery = signal('');
  readonly activeFilter = signal<TravelFilter>('all');
  readonly upcomingCount = computed(() => this.travels().filter(travel => this.travelStatus(travel) !== 'completed').length);
  readonly pastCount = computed(() => this.travels().filter(travel => this.travelStatus(travel) === 'completed').length);
  readonly filteredTravels = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    return this.travels().filter(travel => {
      const matchesSearch = !query || [travel.name, travel.location, travel.description ?? '']
        .some(value => value.toLowerCase().includes(query));
      const status = this.travelStatus(travel);
      const matchesFilter = this.activeFilter() === 'all'
        || (this.activeFilter() === 'upcoming' && status !== 'completed')
        || (this.activeFilter() === 'past' && status === 'completed');
      return matchesSearch && matchesFilter;
    });
  });
  private readonly getTravels = inject(GetTravels);

  ngOnInit(): void {
    void this.loadTravels();
  }

  async loadTravels(): Promise<void> {
    this.loading.set(true);
    this.hasError.set(false);
    try {
      this.travels.set(await this.getTravels.execute());
    } catch {
      this.hasError.set(true);
    } finally {
      this.loading.set(false);
    }
  }

  setSearchQuery(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }

  setFilter(filter: TravelFilter): void {
    this.activeFilter.set(filter);
  }

  clearFilters(): void {
    this.activeFilter.set('all');
    this.searchQuery.set('');
  }

  travelStatus(travel: Travel): TravelStatus {
    return getTravelStatus(travel, this.todayAsIsoDate());
  }

  formatDateRange(travel: Travel): string {
    if (!travel.startDate && !travel.endDate) {
      return 'Dates to be decided';
    }
    if (!travel.startDate) {
      return `Until ${this.formatDate(travel.endDate!, true)}`;
    }
    if (!travel.endDate) {
      return `From ${this.formatDate(travel.startDate, true)}`;
    }
    return `${this.formatDate(travel.startDate, false)} — ${this.formatDate(travel.endDate, true)}`;
  }

  private formatDate(value: string, includeYear: boolean): string {
    const [year, month, day] = value.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    return new Intl.DateTimeFormat('en', {
      month: 'short',
      day: 'numeric',
      ...(includeYear ? {year: 'numeric'} : {})
    }).format(date);
  }

  private todayAsIsoDate(): string {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
