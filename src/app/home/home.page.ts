
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent } from '@ionic/angular';

import { AuthService } from '../core/auth/auth.service';

interface Movie {
  title: string;
  year: number;
  genre: string;
  rating: string;
  poster: string;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonContent],
})
export class HomePage {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  searchTerm = '';
  activeCategory = 'All';
  isLoggingOut = false;

  categories = [
    'All',
    'Action',
    'Drama',
    'Sci-Fi',
    'Adventure',
    'Comedy',
  ];

  featuredMovie = {
    title: 'Dune: Part Two',
    year: 2024,
    genre: 'Sci-Fi · Adventure',
    rating: '8.5',
    description:
      'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
    backdrop:
      'https://image.tmdb.org/t/p/w1280/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
  };

  movies: Movie[] = [
    {
      title: 'Oppenheimer',
      year: 2023,
      genre: 'Drama',
      rating: '8.6',
      poster:
        'https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg',
    },
    {
      title: 'Spider-Man: Across the Spider-Verse',
      year: 2023,
      genre: 'Adventure',
      rating: '8.7',
      poster:
        'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg',
    },
    {
      title: 'The Batman',
      year: 2022,
      genre: 'Action',
      rating: '7.8',
      poster:
        'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg',
    },
    {
      title: 'Dune: Part Two',
      year: 2024,
      genre: 'Sci-Fi',
      rating: '8.5',
      poster:
        'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
    },
    {
      title: 'Avatar: The Way of Water',
      year: 2022,
      genre: 'Adventure',
      rating: '7.6',
      poster:
        'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg',
    },
    {
      title: 'Guardians of the Galaxy Vol. 3',
      year: 2023,
      genre: 'Action',
      rating: '7.9',
      poster:
        'https://image.tmdb.org/t/p/w500/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg',
    },
  ];

  get filteredMovies(): Movie[] {
    return this.movies.filter((movie) => {
      const matchesSearch = movie.title
        .toLowerCase()
        .includes(this.searchTerm.toLowerCase());

      const matchesCategory =
        this.activeCategory === 'All' ||
        movie.genre === this.activeCategory;

      return matchesSearch && matchesCategory;
    });
  }

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm = input.value;
  }

  selectCategory(category: string): void {
    this.activeCategory = category;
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
