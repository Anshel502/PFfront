import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

export interface OrderEmailItem {
  title: string;
  artist?: string;
  quantity: number;
  price: number;
}

@Injectable({ providedIn: 'root' })
export class MailService {
  private http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/api/mail';

  sendWelcome(email: string, name: string) {
    return this.http.post<{ message: string }>(`${this.apiUrl}/register`, {
      email,
      name,
    });
  }

  forgotPassword(email: string) {
    return this.http.post<{ message: string }>(`${this.apiUrl}/forgot-password`, {
      email,
    });
  }

  sendOrderConfirmation(payload: {
    email: string;
    name?: string;
    shippingAddress?: string;
    items: OrderEmailItem[];
    totalAmount: number;
  }) {
    return this.http.post<{ message: string }>(`${this.apiUrl}/order`, payload);
  }
}
