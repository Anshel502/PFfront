import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-payment-success',
  imports: [RouterLink],
  template: `
    <div class="card" style="max-width: 660px; margin: 4rem auto; text-align: center; padding: 3.5rem 2.5rem; border-color: var(--border-glow);">
      <span class="badge badge-paid" style="margin-bottom: 1.25rem; font-size: 0.9rem; padding: 0.45rem 1.1rem;">
        Pago Aprobado
      </span>
      <h2 style="font-size: 3.1rem; margin-bottom: 1rem;">¡Gracias por tu compra!</h2>
      <p style="color: var(--text-secondary); font-size: 1.12rem; margin-bottom: 2rem;">
        Stripe confirmó tu transacción. Tu orden se actualizará automáticamente a <strong>PAID</strong> en tu historial.
      </p>
      <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
        <a routerLink="/orders" class="btn btn-primary" style="padding: 0.95rem 1.8rem; font-size: 1.05rem;">
          Ver mis órdenes
        </a>
        <a routerLink="/" class="btn btn-outline" style="padding: 0.95rem 1.8rem; font-size: 1.05rem;">
          Seguir comprando
        </a>
      </div>
    </div>
  `,
})
export class PaymentSuccessComponent {}
