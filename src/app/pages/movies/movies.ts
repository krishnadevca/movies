import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';  
import { AppService } from '../../services/services';


@Component({
  standalone: true,
  selector: 'app-movies',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './movies.html',
  styleUrls: ['./movies.css']
})

export class MoviesPage implements OnInit {

  movies: any[] = [];
  searchText = '';

  constructor(private appService: AppService,private cdr:ChangeDetectorRef) {}

  ngOnInit() {
    this.loadMovies();
  }

  loadMovies() {
    this.appService.getPopularMovies().subscribe({
      next: (res: any) => {
        this.movies = res.results;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('API Error', err);
      }
    });
  }

  searchMovie() {
    if (!this.searchText.trim()) {
      this.loadMovies();
      this.cdr.detectChanges();
      return;
    }

    this.appService.searchMovies(this.searchText).subscribe({
      next: (res: any) => {
        this.movies = res.results;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Search Error', err);
      }
    });
  }
}
