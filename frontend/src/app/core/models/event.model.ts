import { Artist } from './artist.model';

export interface Event {
  id: number;
  name: string;
  startDate: string;
  endDate: string;
  artists: Artist[]; // La liste des artistes participants
}

// Pour la réponse paginée de l'API (Standard Spring Boot)
export interface Page<T> {
  content: T[];
  totalPages: number;
  totalElements: number;
  size: number;
  number: number; // Numéro de la page actuelle
}