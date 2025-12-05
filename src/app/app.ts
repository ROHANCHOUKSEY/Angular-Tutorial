import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Login],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title="Hello Word";
  n1 = 20;
  n2 = 30;
  incre = this.n1++;
  name = "ANUJ";
  fun(){
  const name = "Rohan Chouksey"
  }
}
 