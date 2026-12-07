
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { environment } from '../../../environments/environment';
import {
  Movie,
  TmdbMovie,
  TmdbMovieResponse,
} from './tmdb.models';

@Injectable({
  providedIn: 'root',
})
export class TmdbService {
  private readonly http = inject(HttpClient);

  private readonly baseUrl = environment.tmdb.baseUrl;
  private readonly imageBaseUrl = environment.tmdb.imageBaseUrl;

  private readonly headers = {
    Authorization: `Bearer ${environment.tmdb.accessToken}`,
    accept: 'application/json',
  };

  getTrendingMovies(): Observable<Movie[]> {
    return this.http
      .get<TmdbMovieResponse>(`${this.baseUrl}/trending/movie/week`, {
        headers: this.headers,
      })
      .pipe(map((response) => response.results.map((movie) => this.mapMovie(movie))));
  }

  getPopularMovies(page = 1): Observable<Movie[]> {
    const params = new HttpParams().set('page', page);

    return this.http
      .get<TmdbMovieResponse>(`${this.baseUrl}/movie/popular`, {
        headers: this.headers,
        params,
      })
      .pipe(map((response) => response.results.map((movie) => this.mapMovie(movie))));
  }

  searchMovies(query: string): Observable<Movie[]> {
    const params = new HttpParams()
      .set('query', query.trim())
      .set('include_adult', false);

    return this.http
      .get<TmdbMovieResponse>(`${this.baseUrl}/search/movie`, {
        headers: this.headers,
        params,
      })
      .pipe(map((response) => response.results.map((movie) => this.mapMovie(movie))));
  }

  private mapMovie(movie: TmdbMovie): Movie {
    const year = movie.release_date
      ? Number(movie.release_date.substring(0, 4))
      : null;

    return {
      id: movie.id,
      title: movie.title,
      year: year && !Number.isNaN(year) ? year : null,
      genreIds: movie.genre_ids,
      rating: movie.vote_average,
      poster: movie.poster_path
        ? `${this.imageBaseUrl}/w500${movie.poster_path}`
        : null,
      backdrop: movie.backdrop_path
        ? `${this.imageBaseUrl}/w1280${movie.backdrop_path}`
        : null,
      overview: movie.overview,
    };
  }
}
