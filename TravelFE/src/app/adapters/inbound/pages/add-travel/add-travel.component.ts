import {Component, inject, signal} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {CreateTravel} from '../../../../application/ports/inbound/create-travel';
import {NewTravel} from '../../../../domain/travel/travel';

@Component({
  selector: 'app-add-travel',
  standalone: true,
  imports: [RouterLink],
  styleUrl: './add-travel.component.scss',
  templateUrl: './add-travel.component.html'
})
export class AddTravelComponent {
  readonly startDate = signal('');
  readonly saving = signal(false);
  readonly errorMessage = signal('');
  private readonly createTravel = inject(CreateTravel);
  private readonly router = inject(Router);

  updateStartDate(event: Event): void {
    this.startDate.set((event.target as HTMLInputElement).value);
  }

  async submitTravel(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    if (this.saving()) {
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
      await this.createTravel.execute(travel);
      await this.router.navigateByUrl('/');
    } catch {
      this.errorMessage.set("We couldn't save your travel plan. Please try again.");
    } finally {
      this.saving.set(false);
    }
  }
}