import { Event } from './event.model';

export interface Artist {
  id: number;
  name: string;
  events?: Event[]; // Liste des événements de l'artiste
}