import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  private apiUrl = 'https://api.tvmaze.com/shows';

  constructor(private http: HttpClient) {}

  getMovies() {
    return this.http.get<any[]>(this.apiUrl);
  }
  
}