import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Order } from '../../core/models/store.models';
import { OrdersService } from '../../core/services/orders.service';

@Component({
  selector: 'app-orders',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  styles: [`
    .header-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.75rem;
      flex-wrap: wrap;
      gap: 1rem;
    }
    h2 {
      font-size: 2.8rem;
      color: var(--purple-neon);
    }
    .order-card {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1.5rem;
      padding: 2rem 2.25rem;
      margin-bottom: 1.25rem;
      flex-wrap: wrap;
    }
    .order-id {
      font-weight: 800;
      color: #fff;
      font-size: 1.35rem;
      margin-bottom: 0.35rem;
    }
    .order-meta {
      color: var(--text-secondary);
      font-size: 1rem;
      margin-top: 0.25rem;
    }
    .order-right {
      text-align: right;
    }
    .order-right .badge {
      font-size: 0.88rem;
      padding: 0.4rem 1rem;
    }
    .order-amount {
      font-size: 1.65rem;
      font-weight: 800;
      color: var(--magenta-accent);
      margin-top: 0.55rem;
    }
    .empty-orders {
      text-align: center;
      padding: 4.5rem 2rem;
    }
    .empty-orders p {
      color: var(--text-secondary);
      font-size: 1.2rem;
      margin-bottom: 1.5rem;
    }
  `],
  template: `
    <div class="header-row">
      <h2>Historial de Órdenes</h2>
      <button class="btn btn-outline" (click)="loadOrders()">Actualizar estado</button>
    </div>

    @if (loading()) {
      <div class="card" style="padding: 2.5rem;">
        <p style="color: var(--text-secondary); font-size: 1.1rem;">Consultando órdenes...</p>
      </div>
    } @else if (orders().length === 0) {
      <div class="card empty-orders">
        <p>Todavía no tienes órdenes registradas.</p>
        <a routerLink="/" class="btn btn-primary" style="padding: 1rem 2rem; font-size: 1.05rem;">
          Ir al catálogo
        </a>
      </div>
    } @else {
      @for (order of orders(); track order.id) {
        <div class="card order-card">
          <div>
            <div class="order-id">Orden #{{ order.id.slice(0, 8).toUpperCase() }}</div>
            <div class="order-meta">{{ order.shippingAddress }}</div>
            <div class="order-meta">
              {{ order.totalItems }} artículo(s) &bull; {{ order.createdAt | date:'medium' }}
            </div>
          </div>

          <div class="order-right">
            <span
              class="badge"
              [class.badge-paid]="order.status === 'PAID'"
              [class.badge-pending]="order.status === 'PENDING'"
              [class.badge-cancelled]="order.status === 'CANCELLED'"
            >
              {{ order.status }}
            </span>
            <div class="order-amount">{{ order.totalAmount | currency:'MXN' }}</div>
          </div>
        </div>
      }
    }
  `,
})
export class OrdersComponent implements OnInit {
  private ordersService = inject(OrdersService);
  orders = signal<Order[]>([]);
  loading = signal(true);

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.loading.set(true);
    this.ordersService.getOrders().subscribe({
      next: (data) => {
        this.orders.set(data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }
}
