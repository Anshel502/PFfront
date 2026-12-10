import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-payment-cancel',
  imports: [RouterLink],
  template: `
    <div class="card" style="max-width: 660px; margin: 4rem auto; text-align: center; padding: 3.5rem 2.5rem;">
      <span class="badge badge-cancelled" style="margin-bottom: 1.25rem; font-size: 0.9rem; padding: 0.45rem 1.1rem;">
        Pago Cancelado
      </span>
      <h2 style="font-size: 3.1rem; margin-bottom: 1rem;">Checkout Interrumpido</h2>
      <p style="color: var(--text-secondary); font-size: 1.12rem; margin-bottom: 2rem;">
        No se realizó ningún cargo a tu tarjeta. Tu orden quedó guardada como pendiente.
      </p>
      <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
        <a routerLink="/orders" class="btn btn-primary" style="padding: 0.95rem 1.8rem; font-size: 1.05rem;">
          Revisar órdenes
        </a>
        <a routerLink="/" class="btn btn-outline" style="padding: 0.95rem 1.8rem; font-size: 1.05rem;">
          Volver al catálogo
        </a>
      </div>
    </div>
  `,
})
export class PaymentCancelComponent {}
