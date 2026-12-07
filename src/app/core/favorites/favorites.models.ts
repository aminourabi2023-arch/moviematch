
import { Movie } from '../tmdb/tmdb.models';

export interface FavoriteMovie extends Movie {
  savedAt: number;
}
