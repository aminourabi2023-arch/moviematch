
import { DecimalPipe } from '@angular/common';
import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular';
import {
  Subject,
  Subscription,
  catchError,
  debounceTime,
  distinctUntilChanged,
  finalize,
  of,
  switchMap,
} from 'rxjs';

import { AuthService } from '../core/auth/auth.service';
import { FavoritesService } from '../core/favorites/favorites.service';
import { Movie } from '../core/tmdb/tmdb.models';
import { TmdbService } from '../core/tmdb/tmdb.service';

interface HomeMovie extends Movie {
  genre: string;
}

interface FeaturedMovie extends HomeMovie {
  description: string;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonContent, DecimalPipe, RouterLink],
})
export class HomePage implements OnInit, OnDestroy {
  private readonly authService = inject(AuthService);
  private readonly favoritesService = inject(FavoritesService);
  private readonly router = inject(Router);
  private readonly tmdbService = inject(TmdbService);

  private readonly searchSubject = new Subject<string>();
  private searchSubscription?: Subscription;

  searchTerm = '';
  activeCategory = 'All';
  isLoggingOut = false;
  isLoading = true;
  errorMessage = '';
  favoriteMessage = '';

  favoriteIds = new Set<number>();
  pendingFavoriteIds = new Set<number>();

  categories = [
    'All',
    'Action',
    'Drama',
    'Sci-Fi',
    'Adventure',
    'Comedy',
  ];

  private readonly genreIds: Record<string, number> = {
    Action: 28,
    Adventure: 12,
    Comedy: 35,
    Drama: 18,
    'Sci-Fi': 878,
  };

  trendingMovies: HomeMovie[] = [];
  movies: HomeMovie[] = [];

  featuredMovie: FeaturedMovie = {
    id: 0,
    title: 'Discover Movies',
    year: null,
    genreIds: [],
    genre: 'Trending',
    rating: 0,
    poster: null,
    backdrop: null,
    overview: '',
    description: 'Discover the latest movies on MovieMatch.',
  };

  ngOnInit(): void {
    this.setupSearch();
    this.loadTrendingMovies();
    this.loadFavorites();
  }

  ngOnDestroy(): void {
    this.searchSubscription?.unsubscribe();
    this.searchSubject.complete();
  }

  private async loadFavorites(): Promise<void> {
    try {
      const favorites = await this.favoritesService.getFavorites();

      this.favoriteIds = new Set(
        favorites.map((favorite) => favorite.id),
      );
    } catch (error) {
      console.error('Load favorites error:', error);
      this.favoriteMessage =
        'Unable to load your favorites. Please try again.';
    }
  }

  isFavorite(movieId: number): boolean {
    return this.favoriteIds.has(movieId);
  }

  isFavoritePending(movieId: number): boolean {
    return this.pendingFavoriteIds.has(movieId);
  }

  async toggleFavorite(movie: Movie): Promise<void> {
    if (
      movie.id <= 0 ||
      this.isFavoritePending(movie.id)
    ) {
      return;
    }

    const wasFavorite = this.isFavorite(movie.id);

    this.pendingFavoriteIds = new Set([
      ...this.pendingFavoriteIds,
      movie.id,
    ]);

    this.favoriteMessage = '';

    try {
      if (wasFavorite) {
        await this.favoritesService.removeFavorite(movie.id);

        const updatedFavorites = new Set(this.favoriteIds);
        updatedFavorites.delete(movie.id);
        this.favoriteIds = updatedFavorites;

        this.favoriteMessage =
          `${movie.title} removed from favorites.`;
      } else {
        await this.favoritesService.addFavorite(movie);

        this.favoriteIds = new Set([
          ...this.favoriteIds,
          movie.id,
        ]);

        this.favoriteMessage =
          `${movie.title} added to favorites.`;
      }
    } catch (error) {
      console.error('Toggle favorite error:', error);

      this.favoriteMessage =
        'Unable to update favorites. Please try again.';
    } finally {
      const updatedPending = new Set(this.pendingFavoriteIds);
      updatedPending.delete(movie.id);
      this.pendingFavoriteIds = updatedPending;
    }
  }

  private loadTrendingMovies(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.tmdbService.getTrendingMovies().subscribe({
      next: (movies) => {
        this.trendingMovies = movies.map((movie) =>
          this.prepareMovie(movie),
        );

        this.movies = [...this.trendingMovies];

        if (this.trendingMovies.length > 0) {
          this.setFeaturedMovie(this.trendingMovies[0]);
        }

        this.isLoading = false;
      },
      error: (error) => {
        console.error('TMDB trending movies error:', error);
        this.errorMessage =
          'Unable to load movies. Please try again later.';
        this.isLoading = false;
      },
    });
  }

  private setupSearch(): void {
    this.searchSubscription = this.searchSubject
      .pipe(
        debounceTime(350),
        distinctUntilChanged(),
        switchMap((query) => {
          this.isLoading = true;
          this.errorMessage = '';

          if (!query) {
            return of(this.trendingMovies);
          }

          return this.tmdbService.searchMovies(query).pipe(
            catchError((error) => {
              console.error('TMDB search error:', error);
              this.errorMessage =
                'Movie search failed. Please try again.';
              return of([]);
            }),
            finalize(() => {
              this.isLoading = false;
            }),
          );
        }),
      )
      .subscribe((movies) => {
        this.movies = movies.map((movie) => this.prepareMovie(movie));
        this.isLoading = false;
      });
  }

  private prepareMovie(movie: Movie): HomeMovie {
    return {
      ...movie,
      genre: this.getGenreNames(movie.genreIds),
    };
  }

  private getGenreNames(genreIds: number[]): string {
    const genreNames: Record<number, string> = {
      28: 'Action',
      12: 'Adventure',
      16: 'Animation',
      35: 'Comedy',
      80: 'Crime',
      99: 'Documentary',
      18: 'Drama',
      10751: 'Family',
      14: 'Fantasy',
      36: 'History',
      27: 'Horror',
      10402: 'Music',
      9648: 'Mystery',
      10749: 'Romance',
      878: 'Sci-Fi',
      10770: 'TV Movie',
      53: 'Thriller',
      10752: 'War',
      37: 'Western',
    };

    return genreIds
      .map((id) => genreNames[id])
      .filter(Boolean)
      .slice(0, 2)
      .join(' · ') || 'Movie';
  }

  get filteredMovies(): HomeMovie[] {
    return this.movies.filter((movie) => {
      if (this.activeCategory === 'All') {
        return true;
      }

      const selectedGenreId = this.genreIds[this.activeCategory];

      return selectedGenreId !== undefined &&
        movie.genreIds.includes(selectedGenreId);
    });
  }

  private setFeaturedMovie(movie: HomeMovie): void {
    this.featuredMovie = {
      ...movie,
      description: movie.overview,
    };
  }

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm = input.value.trim();
    this.searchSubject.next(this.searchTerm);
  }

  selectCategory(category: string): void {
    this.activeCategory = category;
  }

  loadMoviesAgain(): void {
    if (this.searchTerm) {
      this.searchSubject.next(this.searchTerm);
    } else {
      this.loadTrendingMovies();
    }
  }
    focusSearch(event: Event): void {
    event.preventDefault();

    document.getElementById('search')?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });

    const searchInput =
      document.querySelector<HTMLInputElement>(
        '.search-box input',
      );

    searchInput?.focus();
  }

  async onLogout(): Promise<void> {
    if (this.isLoggingOut) {
      return;
    }

    this.isLoggingOut = true;

    try {
      await this.authService.logout();

      await this.router.navigateByUrl('/login', {
        replaceUrl: true,
      });
    } catch (error) {
      console.error('Logout error:', error);
      this.isLoggingOut = false;
    }
  }
}
