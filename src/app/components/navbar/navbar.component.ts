import { Component } from '@angular/core';
import { faHome } from '@fortawesome/free-solid-svg-icons';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {AuthService} from '../../service/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    FaIconComponent,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  faHome = faHome;

  constructor(private auth: AuthService) {
  }

  logOut(){
    this.auth.logOut();
  }

  isLoggedIn(){
    return this.auth.isLoggedIn();
  }
}
