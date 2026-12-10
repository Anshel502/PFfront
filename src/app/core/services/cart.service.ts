import { Injectable, computed, signal } from '@angular/core';
import { Album, CartItem } from '../models/store.models';

@Injectable({ providedIn: 'root' })
export class CartService {
  items = signal<CartItem[]>(JSON.parse(localStorage.getItem('tbr_cart') || '[]'));

  totalItems = computed(() =>
    this.items().reduce((acc, item) => acc + item.quantity, 0),
  );

  totalAmount = computed(() =>
    this.items().reduce((acc, item) => acc + item.album.price * item.quantity, 0),
  );

  addAlbum(album: Album) {
    const current = [...this.items()];
    const idx = current.findIndex((i) => i.album.id === album.id);
    if (idx > -1) {
      if (current[idx].quantity < album.stock) {
        current[idx] = { ...current[idx], quantity: current[idx].quantity + 1 };
      }
    } else if (album.stock > 0) {
      current.push({ album, quantity: 1 });
    }
    this.persist(current);
  }

  updateQuantity(albumId: number, delta: number) {
    const current = this.items()
      .map((item) => {
        if (item.album.id !== albumId) return item;
        const nextQty = Math.min(item.album.stock, item.quantity + delta);
        return { ...item, quantity: nextQty };
      })
      .filter((item) => item.quantity > 0);
    this.persist(current);
  }

  removeAlbum(albumId: number) {
    this.persist(this.items().filter((i) => i.album.id !== albumId));
  }

  clear() {
    this.persist([]);
  }

  private persist(items: CartItem[]) {
    this.items.set(items);
    localStorage.setItem('tbr_cart', JSON.stringify(items));
  }
}
