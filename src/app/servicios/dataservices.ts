import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class Dataservices {
  private base = 'https://rickandmortyapi.com/api';

  constructor(private http: HttpClient) {}

  getCharacters(page?: number): Observable<any> {
    const q = page ? `?page=${page}` : '';
    return this.http.get(`${this.base}/character${q}`);
  }

  getCharacter(id: number): Observable<any> {
    return this.http.get(`${this.base}/character/${id}`);
  }

  getEpisodes(page?: number): Observable<any> {
    const q = page ? `?page=${page}` : '';
    return this.http.get(`${this.base}/episode${q}`);
  }

  getEpisode(id: number): Observable<any> {
    return this.http.get(`${this.base}/episode/${id}`);
  }

  getLocations(page?: number): Observable<any> {
    const q = page ? `?page=${page}` : '';
    return this.http.get(`${this.base}/location${q}`);
  }

  getLocation(id: number): Observable<any> {
    return this.http.get(`${this.base}/location/${id}`);
  }
}

