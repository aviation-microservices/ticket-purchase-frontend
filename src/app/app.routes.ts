import { Routes } from '@angular/router';
import {HomeComponent} from './components/home/home.component';
import {LoginComponent} from './components/login/login.component';
import {ReservationComponent} from './components/reservation/reservation.component';
import {OrderComponent} from './components/order/order.component';
import {TicketsComponent} from './components/tickets/tickets.component';
import {authGuard} from './guard/auth.guard';
import {CustomerPreferencesComponent} from './components/customer-preferences/customer-preferences.component';
import {RecentChangesComponent} from './components/recent-changes/recent-changes.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'reservation', component: ReservationComponent},
  { path: 'order', component: OrderComponent },
  { path: 'tickets', component: TicketsComponent, canActivate: [authGuard] },
  { path: 'preferences', component: CustomerPreferencesComponent },
  { path: 'recent-changes', component: RecentChangesComponent },
  { path: '**', redirectTo: 'home' }
];
