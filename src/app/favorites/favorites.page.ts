
import { DecimalPipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular';

import { FavoriteMovie } from '../core/favorites/favorites.models';
import { FavoritesService } from '../core/favorites/favorites.service';

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.page.html',
  styleUrls: ['./favorites.page.scss'],
  imports: [IonContent, DecimalPipe, RouterLink],
})
export class FavoritesPage implements OnInit {
  private readonly favoritesService = inject(FavoritesService);
  private readonly router = inject(Router);

  favorites: FavoriteMovie[] = [];
  isLoading = true;
  errorMessage = '';
  removingMovieIds = new Set<number>();

  private readonly genreNames: Record<number, string> = {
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

  ngOnInit(): void {
    void this.loadFavorites();
  }

  async loadFavorites(): Promise<void> {
    this.isLoading = true;
    this.errorMessage = '';

    try {
      this.favorites = await this.favoritesService.getFavorites();
    } catch (error) {
      console.error('Load favorites error:', error);
      this.errorMessage =
        'Unable to load your favorites. Please try again.';
    } finally {
      this.isLoading = false;
    }
  }

  getGenres(genreIds: number[]): string {
    return genreIds
      .map((id) => this.genreNames[id])
      .filter(Boolean)
      .slice(0, 2)
      .join(' · ') || 'Movie';
  }

  isRemoving(movieId: number): boolean {
    return this.removingMovieIds.has(movieId);
  }

  async removeFavorite(movie: FavoriteMovie): Promise<void> {
    if (this.isRemoving(movie.id)) {
      return;
    }

    this.removingMovieIds = new Set([
      ...this.removingMovieIds,
      movie.id,
    ]);

    try {
      await this.favoritesService.removeFavorite(movie.id);

      this.favorites = this.favorites.filter(
        (favorite) => favorite.id !== movie.id,
      );
    } catch (error) {
      console.error('Remove favorite error:', error);
      this.errorMessage =
        'Unable to remove this movie. Please try again.';
    } finally {
      const updatedIds = new Set(this.removingMovieIds);
      updatedIds.delete(movie.id);
      this.removingMovieIds = updatedIds;
    }
  }

  goToHome(): void {
    void this.router.navigateByUrl('/home');
  }
}
