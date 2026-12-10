import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Album } from '../../core/models/store.models';
import { AlbumsService } from '../../core/services/albums.service';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-catalog',
  imports: [CurrencyPipe, FormsModule, RouterLink],
  styles: [`
    .hero {
      position: relative;
      overflow: hidden;
      border-radius: 24px;
      padding: 3.75rem 3.5rem;
      margin-bottom: 2.75rem;
      display: grid;
      grid-template-columns: 1.45fr 0.75fr;
      align-items: center;
      gap: 2.5rem;
      background:
        radial-gradient(circle at 82% 45%, rgba(217, 70, 239, 0.38), transparent 48%),
        linear-gradient(125deg, #1e0b42 0%, #3b127a 55%, #581c87 100%);
      border: 1px solid var(--border-glow);
      box-shadow: var(--shadow-glow);
    }
    @media (max-width: 920px) {
      .hero { grid-template-columns: 1fr; padding: 2.5rem; }
      .hero-visual { display: none; }
    }
    .hero-tag {
      display: inline-block;
      background: rgba(15, 6, 34, 0.68);
      border: 1px solid var(--purple-neon);
      color: var(--magenta-accent);
      font-size: 0.85rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      padding: 0.4rem 1rem;
      border-radius: 999px;
      margin-bottom: 1.1rem;
    }
    .hero h1 { font-size: clamp(3rem, 4.8vw, 4.8rem); line-height: 0.98; margin-bottom: 1rem; color: #fff; }
    .hero p { color: var(--text-secondary); max-width: 680px; font-size: 1.12rem; margin-bottom: 1.75rem; }
    .hero-visual { display: flex; justify-content: center; }
    .hero-vinyl {
      width: 280px;
      height: 280px;
      border-radius: 50%;
      background: repeating-radial-gradient(circle, #0d061c 0px, #0d061c 5px, #25104a 6px, #0d061c 10px);
      border: 4px solid rgba(216, 180, 254, 0.4);
      box-shadow: 0 0 48px rgba(192, 132, 252, 0.5);
      display: grid;
      place-items: center;
      animation: spin 18s linear infinite;
    }
    .hero-vinyl-core {
      width: 96px;
      height: 96px;
      border-radius: 50%;
      background: linear-gradient(135deg, #9333ea, #e879f9);
      display: grid;
      place-items: center;
      font-family: 'Bebas Neue', sans-serif;
      font-size: 1.2rem;
      color: #fff;
      letter-spacing: 0.1em;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    .toolbar { display: flex; justify-content: space-between; align-items: center; gap: 1.25rem; margin-bottom: 2rem; flex-wrap: wrap; }
    .toolbar-actions { display: flex; gap: 0.85rem; align-items: center; flex-wrap: wrap; }
    .toolbar h2 { font-size: 2.5rem; color: var(--purple-neon); }
    .search-box { width: 380px; max-width: 100%; }

    .modal-form {
      margin-bottom: 2.25rem;
      border-color: var(--border-glow);
    }
    .form-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 1.15rem;
    }

    .album-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.85rem; }
    .album-card { display: flex; flex-direction: column; justify-content: space-between; padding: 1.5rem; }
    .album-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-glow); }
    .cover-wrap {
      position: relative;
      aspect-ratio: 1 / 1;
      border-radius: 14px;
      overflow: hidden;
      margin-bottom: 1.15rem;
      background: radial-gradient(circle at center, #4c1d95 0%, #170933 70%, #090414 100%);
      display: grid;
      place-items: center;
      border: 1px solid rgba(192, 132, 252, 0.25);
    }
    .cover-wrap img { width: 100%; height: 100%; object-fit: cover; }
    .vinyl-disc {
      width: 74%;
      height: 74%;
      border-radius: 50%;
      background: repeating-radial-gradient(circle, #120824 0px, #120824 4px, #241047 5px, #120824 8px);
      box-shadow: 0 0 28px rgba(0, 0, 0, 0.85);
      display: grid;
      place-items: center;
      transition: transform 0.6s ease;
    }
    .album-card:hover .vinyl-disc { transform: rotate(65deg); }
    .vinyl-label {
      width: 34%;
      height: 34%;
      border-radius: 50%;
      background: linear-gradient(135deg, #9333ea, #e879f9);
      display: grid;
      place-items: center;
    }
    .vinyl-label::after { content: ''; width: 12px; height: 12px; border-radius: 50%; background: #080410; }
    .stock-tag {
      position: absolute;
      top: 12px;
      right: 12px;
      background: rgba(12, 5, 26, 0.85);
      border: 1px solid var(--border-subtle);
      color: var(--text-secondary);
      font-size: 0.8rem;
      font-weight: 700;
      padding: 0.3rem 0.75rem;
      border-radius: 999px;
    }
    .album-title { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 1.25rem; font-weight: 800; color: #fff; margin-bottom: 0.25rem; }
    .album-artist { color: var(--text-secondary); font-size: 0.95rem; margin-bottom: 1rem; }
    .card-footer {
      display: flex;
      flex-direction: column;
      align-items: stretch;
      gap: 0.75rem;
      margin-top: auto;
      padding-top: 1rem;
      border-top: 1px solid rgba(168, 85, 247, 0.18);
    }
    .price {
      font-size: 1.45rem;
      font-weight: 800;
      color: var(--magenta-accent);
    }
    .card-footer .btn {
      width: 100%;
    }
  `],
  template: `
    <section class="hero">
      <div>
        <span class="hero-tag">Ediciones Limitadas &bull; Alta Fidelidad</span>
        <h1>EL PODER DEL ROCK EN CADA SURCO</h1>
        <p>
          Explora nuestra selección curada de álbumes esenciales, clásicos remasterizados y joyas del rock moderno. Compra directo y recibe en tu puerta.
        </p>
        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
          <a routerLink="/orders" class="btn btn-primary">Ver mis pedidos</a>
          <button class="btn btn-outline" (click)="showForm.set(!showForm())">
            {{ showForm() ? 'Cerrar formulario' : '+ Agregar álbum' }}
          </button>
        </div>
      </div>

      <div class="hero-visual">
        <div class="hero-vinyl">
          <div class="hero-vinyl-core">ROCK</div>
        </div>
      </div>
    </section>

    @if (showForm()) {
      <section class="card modal-form">
        <h3 style="font-size: 1.7rem; margin-bottom: 1rem; color: var(--purple-neon);">Registrar Nuevo Álbum</h3>
        <div class="form-grid">
          <div class="input-group">
            <label>Título del álbum</label>
            <input [(ngModel)]="newAlbum.title" placeholder="Ej. Master of Puppets" />
          </div>
          <div class="input-group">
            <label>Banda / Artista</label>
            <input [(ngModel)]="newAlbum.artist" placeholder="Ej. Metallica" />
          </div>
          <div class="input-group">
            <label>Precio (MXN)</label>
            <input type="number" [(ngModel)]="newAlbum.price" placeholder="650" />
          </div>
          <div class="input-group">
            <label>Stock</label>
            <input type="number" [(ngModel)]="newAlbum.stock" placeholder="10" />
          </div>
        </div>
        @if (formError()) {
          <div class="error-banner">{{ formError() }}</div>
        }
        <button class="btn btn-primary" (click)="saveAlbum()">Guardar en catálogo</button>
      </section>
    }

    <div class="toolbar">
      <h2>Catálogo Disponible</h2>
      <div class="toolbar-actions">
        <div class="search-box">
          <input [(ngModel)]="searchTerm" placeholder="Buscar álbum o banda..." />
        </div>
        <button class="btn btn-outline" (click)="loadAlbums()">Recargar</button>
      </div>
    </div>

    @if (loading()) {
      <div class="card"><p style="color: var(--text-secondary);">Cargando discos...</p></div>
    } @else if (apiError()) {
      <div class="card">
        <div class="error-banner">{{ apiError() }}</div>
        <div style="display: flex; gap: 0.75rem;">
          <button class="btn btn-primary" (click)="loadAlbums()">Reintentar</button>
          <a routerLink="/login" class="btn btn-outline">Iniciar sesión</a>
        </div>
      </div>
    } @else if (filteredAlbums().length === 0) {
      <div class="card" style="text-align: center; padding: 2.5rem;">
        <p style="color: var(--text-secondary); margin-bottom: 1rem;">
          No hay álbumes cargados todavía en la base de datos.
        </p>
        <button class="btn btn-primary" (click)="showForm.set(true)">+ Crear primer álbum</button>
      </div>
    } @else {
      <div class="album-grid">
        @for (album of filteredAlbums(); track album.id) {
          <article class="card album-card">
            <div>
              <div class="cover-wrap">
                <span class="stock-tag">
                  {{ album.stock > 0 ? album.stock + ' disp.' : 'Agotado' }}
                </span>

                @if (album.coverUrl || album.image || album.imageUrl) {
                  <img [src]="album.coverUrl || album.image || album.imageUrl" [alt]="album.title || album.name" />
                } @else {
                  <div class="vinyl-disc">
                    <div class="vinyl-label"></div>
                  </div>
                }
              </div>

              <h3 class="album-title">{{ album.title || album.name }}</h3>
              <p class="album-artist">{{ album.artist || album.band || 'Edición de Colección' }}</p>
            </div>

            <div class="card-footer">
              <span class="price">{{ album.price | currency:'MXN' }}</span>
              <button class="btn btn-primary" [disabled]="album.stock <= 0" (click)="addToCart(album)">
                {{ addedId() === album.id ? '¡Agregado!' : (album.stock > 0 ? 'Agregar' : 'Sin stock') }}
              </button>
            </div>
          </article>
        }
      </div>
    }
  `,
})
export class CatalogComponent implements OnInit {
  private albumsService = inject(AlbumsService);
  cart = inject(CartService);

  albums = signal<Album[]>([]);
  loading = signal(true);
  apiError = signal('');
  searchTerm = signal('');
  addedId = signal<number | null>(null);

  showForm = signal(false);
  formError = signal('');
  newAlbum = { title: '', artist: '', price: 650, stock: 10 };

  filteredAlbums = computed(() => {
    const q = this.searchTerm().toLowerCase().trim();
    if (!q) return this.albums();
    return this.albums().filter((a) => {
      const title = (a.title || a.name || '').toLowerCase();
      const artist = (a.artist || a.band || '').toLowerCase();
      return title.includes(q) || artist.includes(q);
    });
  });

  ngOnInit() {
    this.loadAlbums();
  }

  loadAlbums() {
    this.loading.set(true);
    this.apiError.set('');
    this.albumsService.getAlbums().subscribe({
      next: (data) => {
        this.albums.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        if (err.status === 401) {
          this.apiError.set('Tu sesión expiró o necesitas iniciar sesión para ver el catálogo.');
        } else {
          this.apiError.set('No se pudo conectar con http://localhost:3000/api/albums. Verifica que docker compose esté corriendo.');
        }
      },
    });
  }

  saveAlbum() {
    this.formError.set('');
    this.albumsService.createAlbum(this.newAlbum).subscribe({
      next: () => {
        this.showForm.set(false);
        this.newAlbum = { title: '', artist: '', price: 650, stock: 10 };
        this.loadAlbums();
      },
      error: (err) => {
        const msg = err.error?.message;
        this.formError.set(Array.isArray(msg) ? msg.join(', ') : (msg || 'No se pudo crear el álbum (requiere sesión admin o revisa los campos).'));
      },
    });
  }

  addToCart(album: Album) {
    this.cart.addAlbum(album);
    this.addedId.set(album.id);
    setTimeout(() => {
      if (this.addedId() === album.id) this.addedId.set(null);
    }, 900);
  }
}
