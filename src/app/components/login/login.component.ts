import { Component } from '@angular/core';
import {Router} from '@angular/router';
import {FormsModule} from '@angular/forms';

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

  constructor(private router: Router) {
  }

  logIn(){
    // todo: api call
    if(this.email === 'user' && this.password === 'password'){
      // todo: start session
      this.router.navigate(['/home']);
      console.log(`User ${this.email} logged in`);
    }
    else{
      this.error = 'Invalid email or password';
    }
  }
}
