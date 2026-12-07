
import { inject, Injectable } from '@angular/core';

import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  setDoc,
} from 'firebase/firestore';

import { AuthService } from '../auth/auth.service';
import { FIREBASE_DB } from '../firebase/firebase.providers';
import { FavoriteMovie } from './favorites.models';
import { Movie } from '../tmdb/tmdb.models';

@Injectable({
  providedIn: 'root',
})
export class FavoritesService {
  private readonly authService = inject(AuthService);
  private readonly db = inject(FIREBASE_DB);

  private async getFavoritesCollection() {
    const user = await this.authService.getCurrentActiveUser();

    if (!user) {
      throw new Error('AUTHENTICATION_REQUIRED');
    }

    return collection(
      this.db,
      'users',
      user.uid,
      'favorites',
    );
  }

  async getFavorites(): Promise<FavoriteMovie[]> {
    const favoritesCollection =
      await this.getFavoritesCollection();

    const snapshot = await getDocs(favoritesCollection);

    return snapshot.docs.map((document) => ({
      ...document.data(),
      id: Number(document.id),
    })) as FavoriteMovie[];
  }

  async addFavorite(movie: Movie): Promise<void> {
    const favoritesCollection =
      await this.getFavoritesCollection();

    const favoriteRef = doc(
      favoritesCollection,
      String(movie.id),
    );

    const favorite: FavoriteMovie = {
      id: movie.id,
      title: movie.title,
      year: movie.year ?? null,
      genreIds: movie.genreIds,
      rating: movie.rating,
      poster: movie.poster ?? null,
      backdrop: movie.backdrop ?? null,
      overview: movie.overview ?? '',
      savedAt: Date.now(),
    };

    console.log('FAVORITE PAYLOAD:', favorite);
    console.log('FAVORITE PATH:', favoriteRef.path);

    await setDoc(favoriteRef, favorite);
  }

  async removeFavorite(movieId: number): Promise<void> {
    const favoritesCollection =
      await this.getFavoritesCollection();

    await deleteDoc(
      doc(favoritesCollection, String(movieId)),
    );
  }
}
