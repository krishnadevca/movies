import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home';
import { MoviesPage } from './pages/movies/movies';
import { ContactPage } from './pages/contact/contact';
import { MovieDetailsComponent } from './pages/movie-details/movie-details';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'movies', component: MoviesPage },
  { path: 'contact', component: ContactPage },  
  { path: 'movie/:id', component: MovieDetailsComponent }
];
