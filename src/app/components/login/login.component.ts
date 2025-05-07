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
    this.auth.logIn(this.email, this.password).subscribe({
      next: (response) => {
        this.error = '';
        localStorage.setItem('userId', response.userId);
        console.log('User id saved:', response.userId);
        console.log('Logged in successfully', response);
        this.router.navigate(['/home']);
      },
      error: () => {
        this.error = 'Invalid email or password';
      }
    });
  }
}
