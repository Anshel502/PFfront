import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Album } from '../models/store.models';

@Injectable({ providedIn: 'root' })
export class AlbumsService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}${environment.albumsPath}`;

  getAlbums(page = 1, limit = 30) {
    return this.http.get<any>(`${this.baseUrl}?page=${page}&limit=${limit}`).pipe(
      map((res) => {
        if (Array.isArray(res)) return res as Album[];
        return (res?.data ?? res?.albums ?? res?.items ?? []) as Album[];
      }),
    );
  }

  createAlbum(album: Partial<Album>) {
    return this.http.post<Album>(this.baseUrl, album);
  }
}
