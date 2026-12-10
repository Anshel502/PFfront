import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';
import { MailService } from '../../core/services/mail.service';
import { OrdersService } from '../../core/services/orders.service';

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, FormsModule, RouterLink],
  styles: [`
    h2 {
      font-size: 2.8rem;
      color: var(--purple-neon);
      margin-bottom: 1.75rem;
    }
    .checkout-layout {
      display: grid;
      grid-template-columns: 1.45fr 1fr;
      gap: 2rem;
      align-items: start;
    }
    @media (max-width: 960px) {
      .checkout-layout { grid-template-columns: 1fr; }
    }
    .cart-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1.5rem;
      padding: 1.75rem 2rem;
      margin-bottom: 1.25rem;
      flex-wrap: wrap;
    }
    .item-info {
      min-width: 220px;
      flex: 1;
    }
    .item-title {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 1.3rem;
      font-weight: 800;
      color: #fff;
      margin-bottom: 0.25rem;
    }
    .item-unit {
      color: var(--text-secondary);
      font-size: 1rem;
    }
    .qty-controls {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    .qty-btn {
      width: 42px;
      height: 42px;
      border-radius: 10px;
      border: 1px solid var(--border-glow);
      background: rgba(124, 58, 237, 0.25);
      color: #fff;
      font-size: 1.25rem;
      font-weight: 800;
      cursor: pointer;
      transition: background 0.2s ease;
    }
    .qty-btn:hover {
      background: rgba(147, 51, 234, 0.5);
    }
    .qty-value {
      min-width: 32px;
      text-align: center;
      font-size: 1.2rem;
      font-weight: 800;
    }
    .item-subtotal {
      font-size: 1.35rem;
      font-weight: 800;
      color: var(--purple-neon);
      min-width: 130px;
      text-align: right;
    }
    .summary-card {
      padding: 2.25rem;
      border-color: var(--border-glow);
    }
    .summary-card h3 {
      font-size: 2.1rem;
      margin-bottom: 1.25rem;
      color: #fff;
    }
    .summary-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 0.9rem;
      font-size: 1.05rem;
      color: var(--text-secondary);
    }
    .summary-total {
      display: flex;
      justify-content: space-between;
      font-size: 1.65rem;
      font-weight: 800;
      color: var(--magenta-accent);
      border-top: 1px solid var(--border-subtle);
      padding-top: 1.2rem;
      margin: 1.2rem 0 1.5rem;
    }
    .empty-card {
      text-align: center;
      padding: 4.5rem 2rem;
    }
    .empty-card p {
      color: var(--text-secondary);
      font-size: 1.2rem;
      margin-bottom: 1.5rem;
    }
  `],
  template: `
    <h2>Tu Carrito de Rock</h2>

    @if (cart.items().length === 0) {
      <div class="card empty-card">
        <p>Aún no has agregado álbumes a tu carrito.</p>
        <a routerLink="/" class="btn btn-primary" style="padding: 1rem 2rem; font-size: 1.05rem;">
          Explorar catálogo
        </a>
      </div>
    } @else {
      <div class="checkout-layout">
        <div>
          @for (item of cart.items(); track item.album.id) {
            <div class="card cart-item">
              <div class="item-info">
                <h3 class="item-title">{{ item.album.title || item.album.name }}</h3>
                <span class="item-unit">{{ item.album.price | currency:'MXN' }} c/u</span>
              </div>

              <div class="qty-controls">
                <button class="qty-btn" (click)="cart.updateQuantity(item.album.id, -1)">-</button>
                <span class="qty-value">{{ item.quantity }}</span>
                <button class="qty-btn" (click)="cart.updateQuantity(item.album.id, 1)">+</button>
              </div>

              <strong class="item-subtotal">
                {{ item.album.price * item.quantity | currency:'MXN' }}
              </strong>

              <button class="btn btn-danger" (click)="cart.removeAlbum(item.album.id)">
                Quitar
              </button>
            </div>
          }
        </div>

        <aside class="card summary-card">
          <h3>Resumen de Compra</h3>

          <div class="input-group">
            <label>Dirección de envío completa</label>
            <textarea
              rows="3"
              [(ngModel)]="shippingAddress"
              placeholder="Calle, número, ciudad, estado y código postal"
            ></textarea>
          </div>

          <div class="summary-row">
            <span>Artículos ({{ cart.totalItems() }})</span>
            <span>{{ cart.totalAmount() | currency:'MXN' }}</span>
          </div>
          <div class="summary-row">
            <span>Envío estándar</span>
            <span style="color: #86efac; font-weight: 700;">Gratis</span>
          </div>

          <div class="summary-total">
            <span>Total</span>
            <span>{{ cart.totalAmount() | currency:'MXN' }}</span>
          </div>

          @if (error()) {
            <div class="error-banner">{{ error() }}</div>
          }

          <button
            class="btn btn-primary"
            style="width: 100%; padding: 1rem; font-size: 1.1rem;"
            [disabled]="loading()"
            (click)="checkout()"
          >
            {{ loading() ? 'Conectando con Stripe...' : 'Pagar con Stripe' }}
          </button>
        </aside>
      </div>
    }
  `,
})
export class CartComponent {
  cart = inject(CartService);
  private ordersService = inject(OrdersService);
  private mailService = inject(MailService);
  private auth = inject(AuthService);
  private router = inject(Router);

  shippingAddress = 'Calle Principal 123, San Miguel de Allende, Guanajuato, CP 37700';
  loading = signal(false);
  error = signal('');

  checkout() {
    if (!this.auth.isAuthenticated()) {
      this.router.navigate(['/login']);
      return;
    }

    const address = this.shippingAddress.trim();
    if (address.length < 5) {
      this.error.set('Ingresa una dirección de envío válida (mínimo 5 caracteres).');
      return;
    }

    this.loading.set(true);
    this.error.set('');

    const user = this.auth.currentUser();
    const itemsSnapshot = this.cart.items().map((item) => ({
      title: item.album.title || item.album.name || 'Álbum',
      artist: item.album.artist || item.album.band,
      quantity: item.quantity,
      price: item.album.price,
    }));
    const totalSnapshot = this.cart.totalAmount();

    this.ordersService.createOrder(address, this.cart.items()).subscribe({
      next: (res) => {
        const stripeUrl = res?.paymentSession?.url ?? res?.url;
        if (user?.email) {
          this.mailService
            .sendOrderConfirmation({
              email: user.email,
              name: user.name,
              shippingAddress: address,
              items: itemsSnapshot,
              totalAmount: totalSnapshot,
            })
            .subscribe({ error: () => {} });
        }
        this.cart.clear();
        if (stripeUrl) {
          window.location.href = stripeUrl;
        } else {
          this.router.navigate(['/orders']);
        }
      },
      error: (err) => {
        this.loading.set(false);
        const msg = err.error?.message;
        this.error.set(Array.isArray(msg) ? msg.join(', ') : (msg || 'No se pudo procesar la orden'));
      },
    });
  }
}
