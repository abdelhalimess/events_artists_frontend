import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Event, Page } from '../models/event.model';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private apiUrl = '/events'; // Grâce au proxy, pas besoin de http://localhost:8080

  constructor(private http: HttpClient) {}

  // GET /events (avec pagination)
  getEvents(page: number, size: number): Observable<Page<Event>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    return this.http.get<Page<Event>>(this.apiUrl, { params });
  }

  // GET /events/{id}
  getEventById(id: number): Observable<Event> {
    return this.http.get<Event>(`${this.apiUrl}/${id}`);
  }

  // POST /events
  createEvent(event: Partial<Event>): Observable<Event> {
    return this.http.post<Event>(this.apiUrl, event);
  }

  // PUT /events/{id}
  updateEvent(id: number, event: Partial<Event>): Observable<Event> {
    return this.http.put<Event>(`${this.apiUrl}/${id}`, event);
  }

  // DELETE /events/{id}
  deleteEvent(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // POST /events/{eventId}/artists/{artistId} -> Lier un artiste
  addArtistToEvent(eventId: number, artistId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/${eventId}/artists/${artistId}`, {});
  }

  // DELETE /events/{eventId}/artists/{artistId} -> Délier un artiste
  removeArtistFromEvent(eventId: number, artistId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${eventId}/artists/${artistId}`);
  }
}