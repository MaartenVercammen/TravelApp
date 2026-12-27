import {Component, inject, OnInit, signal} from '@angular/core';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {CreateTravel} from '../../../../application/ports/inbound/create-travel';
import {GetTravel} from '../../../../application/ports/inbound/get-travel';
import {UpdateTravel} from '../../../../application/ports/inbound/update-travel';
import {NewTravel} from '../../../../domain/travel/travel';

@Component({
  selector: 'app-add-travel',
  standalone: true,
  imports: [RouterLink],
  styleUrl: './add-travel.component.scss',
  templateUrl: './add-travel.component.html'
})
export class AddTravelComponent implements OnInit {
  readonly travelId = signal<string | null>(null);
  readonly name = signal('');
  readonly location = signal('');
  readonly description = signal('');
  readonly startDate = signal('');
  readonly endDate = signal('');
  readonly saving = signal(false);
  readonly loadingTravel = signal(false);
  readonly travelLoadError = signal(false);
  readonly errorMessage = signal('');
  private readonly createTravel = inject(CreateTravel);
  private readonly getTravel = inject(GetTravel);
  private readonly updateTravel = inject(UpdateTravel);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.travelId.set(id);
    if (id) {
      void this.loadTravel(id);
    }
  }

  async loadTravel(id: string): Promise<void> {
    this.loadingTravel.set(true);
    this.travelLoadError.set(false);
    this.errorMessage.set('');
    try {
      const travel = await this.getTravel.execute(id);
      this.name.set(travel.name);
      this.location.set(travel.location);
      this.description.set(travel.description ?? '');
      this.startDate.set(travel.startDate ?? '');
      this.endDate.set(travel.endDate ?? '');
    } catch {
      this.travelLoadError.set(true);
      this.errorMessage.set("We couldn't load this travel plan. Please try again.");
    } finally {
      this.loadingTravel.set(false);
    }
  }

  updateStartDate(event: Event): void {
    this.startDate.set((event.target as HTMLInputElement).value);
  }

  retryLoadTravel(): void {
    const id = this.travelId();
    if (id) {
      void this.loadTravel(id);
    }
  }

  async submitTravel(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    if (this.saving() || this.loadingTravel() || this.travelLoadError()) {
      return;
    }

    const form = event.currentTarget as HTMLFormElement;
    if (!form.reportValidity()) {
      return;
    }

    const formData = new FormData(form);
    const startDate = String(formData.get('startDate') ?? '');
    const endDate = String(formData.get('endDate') ?? '');
    if (startDate && endDate && endDate < startDate) {
      this.errorMessage.set('The return date must be on or after the departure date.');
      return;
    }

    const travel: NewTravel = {
      name: String(formData.get('name') ?? '').trim(),
      location: String(formData.get('location') ?? '').trim(),
      description: String(formData.get('description') ?? '').trim() || null,
      startDate: startDate || null,
      endDate: endDate || null
    };

    this.saving.set(true);
    this.errorMessage.set('');
    try {
      const id = this.travelId();
      if (id) {
        await this.updateTravel.execute({id, ...travel});
      } else {
        await this.createTravel.execute(travel);
      }
      await this.router.navigateByUrl('/');
    } catch {
      this.errorMessage.set(this.travelId()
        ? "We couldn't update your travel plan. Please try again."
        : "We couldn't save your travel plan. Please try again.");
    } finally {
      this.saving.set(false);
    }
  }
}