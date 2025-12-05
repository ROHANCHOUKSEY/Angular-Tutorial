import { Component } from '@angular/core';
import { Registration } from '../registration/registration';

@Component({
  selector: 'app-login',
  imports: [Registration],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  login = "User Is Login"
}
   