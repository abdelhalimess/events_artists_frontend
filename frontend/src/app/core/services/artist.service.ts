import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Artist } from '../models/artist.model';
import { Page } from '../models/event.model'; // On réutilise l'interface Page

@Injectable({
  providedIn: 'root'
})
export class ArtistService {
  private apiUrl = '/artists';

  constructor(private http: HttpClient) {}

  // GET /artists (Pagination + Recherche optionnelle par nom)
  getArtists(page: number, size: number, name?: string): Observable<Page<Artist>> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());

    if (name) {
      params = params.set('name', name); // Vérifier si l'API supporte ce paramètre
    }

    return this.http.get<Page<Artist>>(this.apiUrl, { params });
  }

  // GET /artists/{id}
  getArtistById(id: number): Observable<Artist> {
    return this.http.get<Artist>(`${this.apiUrl}/${id}`);
  }

  // POST /artists
  createArtist(artist: Partial<Artist>): Observable<Artist> {
    return this.http.post<Artist>(this.apiUrl, artist);
  }

  // PUT /artists/{id}
  updateArtist(id: number, artist: Partial<Artist>): Observable<Artist> {
    return this.http.put<Artist>(`${this.apiUrl}/${id}`, artist);
  }

  // DELETE /artists/{id}
  deleteArtist(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}