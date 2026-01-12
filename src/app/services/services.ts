import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AppService {

  private apiKey = '4a4dcf0a089fdf8d7c79b864096907e7';
  private baseUrl = 'https://api.themoviedb.org/3';

  constructor(private http: HttpClient) {}

  getPopularMovies() {
    return this.http.get(
      `${this.baseUrl}/movie/popular?api_key=${this.apiKey}`
    );
  }

  searchMovies(query: string) {
    return this.http.get(
      `${this.baseUrl}/search/movie?api_key=${this.apiKey}&query=${query}`
    );
  }

  // ✅ ADD THIS
  getMovieDetails(id: number) {
    return this.http.get(
      `${this.baseUrl}/movie/${id}?api_key=${this.apiKey}`
    );
  }
}
