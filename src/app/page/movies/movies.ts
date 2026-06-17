import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieApi } from '../../movie-api';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movies.html',
  styleUrls: ['./movies.css']
})
export class Movies implements OnInit {

  movies: any[] = [];

  constructor(private movieApi: MovieApi) {}

  ngOnInit(): void {
    this.movieApi.getMovies().subscribe({
      next: (data) => {
        this.movies = data;
        console.log('Movies Loaded:', data.length);
      },
      error: (err) => {
        console.error('API Error:', err);
      }
    });
  }

  test() {
    console.log('Movies Length =', this.movies.length);
  }
}