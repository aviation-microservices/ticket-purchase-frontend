import { Component } from '@angular/core';
import {Router} from '@angular/router';
import {FormsModule} from '@angular/forms';
import {AuthService} from '../../service/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  error: string = '';

  constructor(private auth: AuthService, private router: Router) {
  }

  logIn(){
    // todo: api call
    const success = this.auth.logIn(this.email, this.password);
    if (success) {
      this.error = '';
      this.router.navigate(['/home']);
    } else {
      this.error = 'Invalid email or password';
    }
  }
}
