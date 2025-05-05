import { Routes } from '@angular/router';
import {HomeComponent} from './components/home/home.component';
import {LoginComponent} from './components/login/login.component';
import {SearchbarComponent} from './components/searchbar/searchbar.component';
import {ReservationComponent} from './components/reservation/reservation.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'reservation', component: ReservationComponent},
  { path: '**', redirectTo: 'home' }
];
