import { type Sector, type ServiceId, services } from './data';

class QuoteState {
  service = $state<ServiceId>('gastro');
  sector = $state<Sector>(services[0].sector);

  selectService(id: ServiceId) {
    this.service = id;
    this.sector = services.find((service) => service.id === id)?.sector ?? 'other';
    const section = document.getElementById('cotizador');
    section?.focus({ preventScroll: true });
    section?.scrollIntoView();
  }
}

export const quoteState = new QuoteState();
