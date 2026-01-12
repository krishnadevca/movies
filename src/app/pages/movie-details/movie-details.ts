import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AppService } from '../../services/services';

@Component({
  selector: 'app-movie-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './movie-details.html',
  styleUrls: ['./movie-details.css']
})
export class MovieDetailsComponent implements OnInit {

  movie: any;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private appService: AppService,
    private cdr: ChangeDetectorRef   // ✅ ONLY constructor
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    console.log('Movie ID:', id);

    if (id) {
      this.appService.getMovieDetails(id).subscribe({
        next: (res: any) => {
          console.log('Movie Details:', res);
          this.movie = res;
          this.loading = false;
          this.cdr.detectChanges();   // ✅ refresh UI
        },
        error: (err) => {
          console.error('Movie Details Error:', err);
          this.loading = false;
          this.cdr.detectChanges();
        }
      });
    }
  }
}
