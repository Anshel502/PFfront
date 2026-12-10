import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CartItem, Order } from '../models/store.models';

@Injectable({ providedIn: 'root' })
export class OrdersService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/orders`;

  createOrder(shippingAddress: string, cartItems: CartItem[]) {
    return this.http.post<any>(this.baseUrl, {
      shippingAddress,
      items: cartItems.map((i) => ({
        albumId: i.album.id,
        quantity: i.quantity,
      })),
    });
  }

  getOrders(page = 1, limit = 30) {
    return this.http
      .get<any>(`${this.baseUrl}?page=${page}&limit=${limit}`)
      .pipe(map((res) => (Array.isArray(res) ? res : (res?.data ?? [])) as Order[]));
  }
}
